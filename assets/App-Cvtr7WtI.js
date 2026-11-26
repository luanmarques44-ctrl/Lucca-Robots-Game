import{r as et}from"./index-BaqtNuBJ.js";import"./index-CmdrYYXl.js";var ic={exports:{}},ea={};var zu;function Qf(){if(zu)return ea;zu=1;var i=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,s,r){var a=null;if(r!==void 0&&(a=""+r),s.key!==void 0&&(a=""+s.key),"key"in s){r={};for(var o in s)o!=="key"&&(r[o]=s[o])}else r=s;return s=r.ref,{$$typeof:i,type:n,key:a,ref:s!==void 0?s:null,props:r}}return ea.Fragment=e,ea.jsx=t,ea.jsxs=t,ea}var Bu;function ep(){return Bu||(Bu=1,ic.exports=Qf()),ic.exports}var E=ep();const tp="/Lucca-Robots-Game/assets/cabecaDura-costas-BFfxsQpV.webp",np="/Lucca-Robots-Game/assets/cabecaDura-frente-CkpYON-u.webp",ip="/Lucca-Robots-Game/assets/cabecaDura-perfil-Bz8LJF_O.webp",sp="/Lucca-Robots-Game/assets/espinhoso-costas-CNJnv356.webp",rp="/Lucca-Robots-Game/assets/espinhoso-frente-ByY0elcb.webp",ap="/Lucca-Robots-Game/assets/espinhoso-perfil-goBpusqu.webp",op="/Lucca-Robots-Game/assets/lancaChamas-costas-oWxaHJcV.webp",cp="/Lucca-Robots-Game/assets/lancaChamas-frente-Dks7owKw.webp",lp="/Lucca-Robots-Game/assets/lancaChamas-perfil-DgagKi3s.webp",up="/Lucca-Robots-Game/assets/magico-costas-DYPJXcfV.webp",dp="/Lucca-Robots-Game/assets/magico-frente-DY2lzfPk.webp",hp="/Lucca-Robots-Game/assets/magico-perfil-B-RDTwjc.webp",fp="/Lucca-Robots-Game/assets/martelaca-costas-B11d1_yl.webp",pp="/Lucca-Robots-Game/assets/martelaca-frente-BgCUYIyE.webp",mp="/Lucca-Robots-Game/assets/martelaca-perfil-N9UYhDNp.webp",gp="/Lucca-Robots-Game/assets/ostronauti-costas-C9-8g28C.webp",xp="/Lucca-Robots-Game/assets/ostronauti-frente-pZCPqgfy.webp",_p="/Lucca-Robots-Game/assets/ostronauti-perfil-BZ-K9iay.webp",vp="/Lucca-Robots-Game/assets/senhorTempo-costas-C19ozpgQ.webp",yp="/Lucca-Robots-Game/assets/senhorTempo-frente-CJg9Ud-j.webp",Mp="/Lucca-Robots-Game/assets/senhorTempo-perfil-CWvrU9-k.webp",Jn=(i,e,t,n,s,r,a)=>({name:i,icon:e,color:t,shape:n,reach:s,strength:r,slow:a}),xt={ostronauti:{run:10,air:5.2,airName:"Mochila a jato",first:Jn("Pulso orbital","orbit",5828607,"orb",16,2.4),second:Jn("Bombardeio espacial","rocket",7321343,"meteor",7,1.85)},senhorTempo:{run:9.6,air:7.6,airName:"Salto temporal",first:Jn("Pulso temporal","clock",6488048,"clock",8,1.25,2.4),second:Jn("Parada temporal","pause",15649655,"clock",8,1.7,3.4)},magico:{run:10.2,air:8.7,airName:"Impulso arcano",first:Jn("Esfera arcana","sparkles",14254591,"orb",18,2.6),second:Jn("Vórtice arcano","swirl",12217087,"vortex",8,2.05)},martelaca:{run:9.9,air:10.4,airName:"Salto de mola",first:Jn("Giro de martelos","hammer",16765042,"shock",5.6,2.45),second:Jn("Impacto sísmico","impact",16762995,"shock",8,2.6)},espinhoso:{run:11.8,air:7.6,airName:"Pulo de espinhos",first:Jn("Rajada de espinhos","bolt",8060863,"spikes",11,2.1),second:Jn("Barreira espinhosa","shield",7208897,"spikeRing",6.8,2.05)},lancaChamas:{run:10.4,air:8.4,airName:"Impulso de brasa",first:Jn("Leque de fogo","flame",16747330,"arc",9,2.45),second:Jn("Chuva de fogo","comet",16739881,"meteor",7.6,2.3)},cabecaDura:{run:9.2,air:7.5,airName:"Salto blindado",first:Jn("Escudo Impenetrável","shield",6479871,"shield",0,0),second:Jn("Descarga elétrica","bolt",6417151,"shock",7,2.1)}};function bp(i,e,t,n,s){const r=Math.hypot(e,t);return r>i.reach?!1:!(i.shape==="orb"||i.shape==="arc"||i.shape==="spikes"&&i.reach>8)||r<.05||(e*n+t*s)/r>=(i.shape==="arc"?.53:.69)}const Sp="/Lucca-Robots-Game/assets/IMG_4573_1780875254934-DqEJK1sx.webp",wp="/Lucca-Robots-Game/assets/IMG_4574_1780875254934-r-TXLELR.webp",Ep="/Lucca-Robots-Game/assets/IMG_4575_1780875254934-exwUvHTy.webp",Tp="/Lucca-Robots-Game/assets/IMG_4576_1780875254934-B2FNCpyL.webp",Ap="/Lucca-Robots-Game/assets/IMG_4577_1780875254934-DRZOoaeW.webp",Cp="/Lucca-Robots-Game/assets/IMG_4578_1780875254934-DPlkIXSO.webp",Rp="/Lucca-Robots-Game/assets/IMG_4579_1780875254934-Ca9_MXFX.webp",Lo={magico:{id:"magico",name:"Mágico",rarity:"raro",rarityLabel:"RARO",role:"Conjurador",power:"Esferas de Energia",description:"Atira orbes de energia arcana. Mestre das artes místicas e dos portais.",primaryColor:"#7722aa",accentColor:"#cc44ff",glow:"#cc44ff",color:7807658,s1:xt.magico.first.icon,s2:xt.magico.second.icon,thumbnail:Rp,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.magico.first.name,icon:xt.magico.first.icon,desc:"Esfera de energia lançada para a frente"},{name:xt.magico.second.name,icon:xt.magico.second.icon,desc:"Vórtice arcano devastador"}]},senhorTempo:{id:"senhorTempo",name:"Senhor do Tempo",rarity:"raro",rarityLabel:"RARO",role:"Manipulador",power:"Manipulação Temporal",description:"Cria vórtices e controla o tempo. Elegante e extremamente poderoso.",primaryColor:"#1a3a8a",accentColor:"#44aaff",glow:"#44aaff",color:1718922,s1:xt.senhorTempo.first.icon,s2:xt.senhorTempo.second.icon,thumbnail:Cp,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.senhorTempo.first.name,icon:xt.senhorTempo.first.icon,desc:"Retarda os inimigos atingidos"},{name:xt.senhorTempo.second.name,icon:xt.senhorTempo.second.icon,desc:"Retarda o chefe e os inimigos próximos"}]},espinhoso:{id:"espinhoso",name:"Espinhoso",rarity:"comum",rarityLabel:"COMUM",role:"Defensor",power:"Barreira Espinhosa",description:"Cobre-se de espinhos de energia. Defensor implacável com carro blindado.",primaryColor:"#228833",accentColor:"#44ff88",glow:"#44ff88",color:2263091,s1:xt.espinhoso.first.icon,s2:xt.espinhoso.second.icon,thumbnail:Ep,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.espinhoso.first.name,icon:xt.espinhoso.first.icon,desc:"Rajada de espinhos para a frente"},{name:xt.espinhoso.second.name,icon:xt.espinhoso.second.icon,desc:"Espinhos de energia ao redor"}]},ostronauti:{id:"ostronauti",name:"Ostronauti",rarity:"raro",rarityLabel:"RARO",role:"Ofensivo",power:"Propulsor Galáctico",description:"Dash de alta velocidade e impacto. Armadura espacial multicolorida e alegre.",primaryColor:"#2255cc",accentColor:"#22ddff",glow:"#22ddff",color:2250188,s1:xt.ostronauti.first.icon,s2:xt.ostronauti.second.icon,thumbnail:Ap,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.ostronauti.first.name,icon:xt.ostronauti.first.icon,desc:"Dash orbital supersônico"},{name:xt.ostronauti.second.name,icon:xt.ostronauti.second.icon,desc:"Bombardeio espacial em área"}]},martelaca:{id:"martelaca",name:"Martelaça",rarity:"comum",rarityLabel:"COMUM",role:"Guerreiro",power:"Impacto Sísmico",description:"Golpes poderosos e ataques em área. Simpático, com molas e martelos gigantes.",primaryColor:"#ddaa22",accentColor:"#ffdd44",glow:"#ffdd44",color:14527010,s1:xt.martelaca.first.icon,s2:xt.martelaca.second.icon,thumbnail:Tp,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.martelaca.first.name,icon:xt.martelaca.first.icon,desc:"Giro de martelos em área"},{name:xt.martelaca.second.name,icon:xt.martelaca.second.icon,desc:"Impacto sísmico total"}]},lancaChamas:{id:"lancaChamas",name:"Lança Chamas",rarity:"comum",rarityLabel:"COMUM",role:"Especialista",power:"Chuva de Fogo",description:"Ataques de fogo em cone e dano contínuo. Presença agressiva e intimidadora.",primaryColor:"#cc2200",accentColor:"#ff6600",glow:"#ff6600",color:13378048,s1:xt.lancaChamas.first.icon,s2:xt.lancaChamas.second.icon,thumbnail:Sp,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.lancaChamas.first.name,icon:xt.lancaChamas.first.icon,desc:"Fogo em cone à frente"},{name:xt.lancaChamas.second.name,icon:xt.lancaChamas.second.icon,desc:"Chuva de brasas ao redor"}]},cabecaDura:{id:"cabecaDura",name:"Cabeça Dura",rarity:"comum",rarityLabel:"COMUM",role:"Tanque",power:"Escudo Impenetrável",description:"Aumenta a defesa drasticamente. Robô simpático azul/prata imbatível.",primaryColor:"#3355bb",accentColor:"#55aaff",glow:"#55aaff",color:3364283,s1:xt.cabecaDura.first.icon,s2:xt.cabecaDura.second.icon,thumbnail:wp,skills:[{name:"Soco",icon:"fist",desc:"Ataque corpo a corpo sem recarga"},{name:xt.cabecaDura.first.name,icon:xt.cabecaDura.first.icon,desc:"Bloqueia dano por 2,5 segundos"},{name:xt.cabecaDura.second.name,icon:xt.cabecaDura.second.icon,desc:"Descarga elétrica do escudo"}]}},Fh=["senhorTempo","espinhoso","ostronauti","magico","martelaca","lancaChamas","cabecaDura"],Pp=Object.assign({"../assets/portraits/cabecaDura-costas.webp":tp,"../assets/portraits/cabecaDura-frente.webp":np,"../assets/portraits/cabecaDura-perfil.webp":ip,"../assets/portraits/espinhoso-costas.webp":sp,"../assets/portraits/espinhoso-frente.webp":rp,"../assets/portraits/espinhoso-perfil.webp":ap,"../assets/portraits/lancaChamas-costas.webp":op,"../assets/portraits/lancaChamas-frente.webp":cp,"../assets/portraits/lancaChamas-perfil.webp":lp,"../assets/portraits/magico-costas.webp":up,"../assets/portraits/magico-frente.webp":dp,"../assets/portraits/magico-perfil.webp":hp,"../assets/portraits/martelaca-costas.webp":fp,"../assets/portraits/martelaca-frente.webp":pp,"../assets/portraits/martelaca-perfil.webp":mp,"../assets/portraits/ostronauti-costas.webp":gp,"../assets/portraits/ostronauti-frente.webp":xp,"../assets/portraits/ostronauti-perfil.webp":_p,"../assets/portraits/senhorTempo-costas.webp":vp,"../assets/portraits/senhorTempo-frente.webp":yp,"../assets/portraits/senhorTempo-perfil.webp":Mp}),Ip=[["frente","Frente"],["perfil","Perfil"],["costas","Costas"]];function Oh(i,e="frente"){return Pp["../assets/portraits/"+i+"-"+e+".webp"]}function Lp({id:i}){const[e,t]=et.useState("frente"),n=Lo[i],s=e==="referencia";return E.jsxs("div",{className:"robot-portrait",children:[E.jsx("div",{className:"robot-portrait-pane"+(s?" robot-portrait-reference":""),children:E.jsx("img",{src:s?n.thumbnail:Oh(i,e),alt:s?"Ficha de referência de "+n.name:"Modelo de "+n.name+" em "+e,width:360,height:360,draggable:!1})}),E.jsxs("div",{className:"robot-portrait-angles","aria-label":"Vista do personagem",children:[Ip.map(([r,a])=>E.jsx("button",{className:"game-toolbar-button","aria-pressed":e===r,onClick:()=>t(r),children:a},r)),E.jsx("button",{className:"game-toolbar-button","aria-pressed":s,onClick:()=>t("referencia"),children:"Referência"})]})]})}const Ql="184",Np=0,Vu=1,Dp=2,Ma=1,Up=2,ga=3,Ps=0,Zn=1,an=2,rs=0,Nr=1,Ta=2,Gu=3,Hu=4,Fp=5,Ys=100,Op=101,kp=102,zp=103,Bp=104,Vp=200,Gp=201,Hp=202,Wp=203,Jc=204,Kc=205,jp=206,Xp=207,qp=208,Zp=209,Yp=210,$p=211,Jp=212,Kp=213,Qp=214,Qc=0,el=1,tl=2,Fr=3,nl=4,il=5,sl=6,rl=7,$o=0,e0=1,t0=2,Oi=0,kh=1,zh=2,Bh=3,eu=4,Vh=5,Gh=6,Hh=7,Wh=300,tr=301,Or=302,sc=303,rc=304,Jo=306,Is=1e3,ns=1001,al=1002,In=1003,n0=1004,ja=1005,Ln=1006,ac=1007,Ts=1008,ii=1009,jh=1010,Xh=1011,Aa=1012,tu=1013,Gi=1014,Si=1015,cs=1016,nu=1017,iu=1018,Ca=1020,qh=35902,Zh=35899,Yh=1021,$h=1022,wi=1023,ls=1026,Js=1027,su=1028,ru=1029,nr=1030,au=1031,ou=1033,wo=33776,Eo=33777,To=33778,Ao=33779,ol=35840,cl=35841,ll=35842,ul=35843,dl=36196,hl=37492,fl=37496,pl=37488,ml=37489,No=37490,gl=37491,xl=37808,_l=37809,vl=37810,yl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Nl=36495,Dl=36283,Ul=36284,Do=36285,Fl=36286,i0=3200,Ra=0,s0=1,Es="",Pn="srgb",Uo="srgb-linear",Fo="linear",qt="srgb",dr=7680,Wu=519,r0=512,a0=513,o0=514,cu=515,c0=516,l0=517,lu=518,u0=519,Ol=35044,ju="300 es",Di=2e3,Pa=2001;function d0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){const i=Oo("canvas");return i.style.display="block",i}const Xu={};function ko(...i){const e="THREE."+i.shift();console.log(e,...i)}function Jh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pt(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Nt(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kl(...i){const e=i.join(" ");e in Xu||(Xu[e]=!0,pt(...i))}function f0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const p0={[Qc]:el,[tl]:sl,[nl]:rl,[Fr]:il,[el]:Qc,[sl]:tl,[rl]:nl,[il]:Fr};class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qu=1234567;const ba=Math.PI/180,Ia=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function m0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function g0(i,e,t){return i!==e?(t-i)/(e-i):0}function Sa(i,e,t){return(1-t)*i+t*e}function x0(i,e,t,n){return Sa(i,e,1-Math.exp(-t*n))}function _0(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function v0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function M0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function b0(i,e){return i+Math.random()*(e-i)}function S0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(i){return i*ba}function T0(i){return i*Ia}function A0(i){return(i&i-1)===0&&i!==0}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function R0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*u,o*l);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wn={DEG2RAD:ba,RAD2DEG:Ia,generateUUID:ki,clamp:Ct,euclideanModulo:uu,mapLinear:m0,inverseLerp:g0,lerp:Sa,damp:x0,pingpong:_0,smoothstep:v0,smootherstep:y0,randInt:M0,randFloat:b0,randFloatSpread:S0,seededRandom:w0,degToRad:E0,radToDeg:T0,isPowerOfTwo:A0,ceilPowerOfTwo:C0,floorPowerOfTwo:R0,setQuaternionFromProperEuler:P0,normalize:Zt,denormalize:bi},Cu=class Cu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cu.prototype.isVector2=!0;let Se=Cu;class Zr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||c!==h||l!==f||u!==m){let p=c*h+l*f+u*m+d*v;p<0&&(h=-h,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+h*o,l=l*g+f*o,u=u*g+m*o,d=d*g+v*o}else{c=c*g+h*o,l=l*g+f*o,u=u*g+m*o,d=d*g+v*o;const _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+c*f-l*h,e[t+1]=c*m+u*h+l*d-o*f,e[t+2]=l*m+u*f+o*h-c*d,e[t+3]=u*m-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ru=class Ru{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;let z=Ru;const oc=new z,Zu=new Zr,Pu=class Pu{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],M=s[4],b=s[7],L=s[2],w=s[5],U=s[8];return r[0]=a*v+o*_+c*L,r[3]=a*p+o*M+c*w,r[6]=a*g+o*b+c*U,r[1]=l*v+u*_+d*L,r[4]=l*p+u*M+d*w,r[7]=l*g+u*b+d*U,r[2]=h*v+f*_+m*L,r[5]=h*p+f*M+m*w,r[8]=h*g+f*b+m*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pu.prototype.isMatrix3=!0;let Mt=Pu;const cc=new Mt,Yu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I0(){const i={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Uo]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}const Dt=I0();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hr;class L0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=Oo("canvas")),hr.width=e.width,hr.height=e.height;const s=hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let N0=0;class du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?L0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let D0=0;const uc=new z;class On extends rr{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,n=ns,s=ns,r=Ln,a=Ts,o=wi,c=ii,l=On.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ki(),this.name="",this.source=new du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Wh;On.DEFAULT_ANISOTROPY=1;const Iu=class Iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,b=(f+1)/2,L=(g+1)/2,w=(u+h)/4,U=(d+v)/4,x=(m+p)/4;return M>b&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=U/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=x/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=U/r,s=x/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iu.prototype.isVector4=!0;let dn=Iu;class U0 extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new On(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new du(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends U0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kh extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class F0 extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yo=class Yo{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,m,v,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,m=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,m=l*u,v=l*d;t[0]=h+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,m=l*u,v=l*d;t[0]=h-v*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,m=o*u,v=o*d;t[0]=c*u,t[4]=m*l-f,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=v-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+m,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,k0)}lookAt(e,t,n){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),_s.crossVectors(n,ti),_s.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),_s.crossVectors(n,ti)),_s.normalize(),Xa.crossVectors(ti,_s),s[0]=_s.x,s[4]=Xa.x,s[8]=ti.x,s[1]=_s.y,s[5]=Xa.y,s[9]=ti.y,s[2]=_s.z,s[6]=Xa.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],b=n[11],L=n[15],w=s[0],U=s[4],x=s[8],P=s[12],S=s[1],T=s[5],O=s[9],F=s[13],R=s[2],C=s[6],N=s[10],k=s[14],B=s[3],G=s[7],ie=s[11],le=s[15];return r[0]=a*w+o*S+c*R+l*B,r[4]=a*U+o*T+c*C+l*G,r[8]=a*x+o*O+c*N+l*ie,r[12]=a*P+o*F+c*k+l*le,r[1]=u*w+d*S+h*R+f*B,r[5]=u*U+d*T+h*C+f*G,r[9]=u*x+d*O+h*N+f*ie,r[13]=u*P+d*F+h*k+f*le,r[2]=m*w+v*S+p*R+g*B,r[6]=m*U+v*T+p*C+g*G,r[10]=m*x+v*O+p*N+g*ie,r[14]=m*P+v*F+p*k+g*le,r[3]=_*w+M*S+b*R+L*B,r[7]=_*U+M*T+b*C+L*G,r[11]=_*x+M*O+b*N+L*ie,r[15]=_*P+M*F+b*k+L*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],_=c*f-l*h,M=o*f-l*d,b=o*h-c*d,L=a*f-l*u,w=a*h-c*u,U=a*d-o*u;return t*(v*_-p*M+g*b)-n*(m*_-p*L+g*w)+s*(m*M-v*L+g*U)-r*(m*b-v*w+p*U)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=t*o-n*a,M=t*c-s*a,b=t*l-r*a,L=n*c-s*o,w=n*l-r*o,U=s*l-r*c,x=u*v-d*m,P=u*p-h*m,S=u*g-f*m,T=d*p-h*v,O=d*g-f*v,F=h*g-f*p,R=_*F-M*O+b*T+L*S-w*P+U*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=(o*F-c*O+l*T)*C,e[1]=(s*O-n*F-r*T)*C,e[2]=(v*U-p*w+g*L)*C,e[3]=(h*w-d*U-f*L)*C,e[4]=(c*S-a*F-l*P)*C,e[5]=(t*F-s*S+r*P)*C,e[6]=(p*b-m*U-g*M)*C,e[7]=(u*U-h*b+f*M)*C,e[8]=(a*O-o*S+l*x)*C,e[9]=(n*S-t*O-r*x)*C,e[10]=(m*w-v*b+g*_)*C,e[11]=(d*b-u*w-f*_)*C,e[12]=(o*P-a*T-c*x)*C,e[13]=(t*T-n*P+s*x)*C,e[14]=(v*M-m*L-p*_)*C,e[15]=(u*L-d*M+h*_)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,m=r*d,v=a*u,p=a*d,g=o*d,_=c*l,M=c*u,b=c*d,L=n.x,w=n.y,U=n.z;return s[0]=(1-(v+g))*L,s[1]=(f+b)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(h+g))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(m+M)*U,s[9]=(p-_)*U,s[10]=(1-(h+v))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(s[0],s[1],s[2]).length();const o=fr.set(s[4],s[5],s[6]).length(),c=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);const l=1/a,u=1/o,d=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Di,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Di)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Pa)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Di,c=!1){const l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Di)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Pa)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yo.prototype.isMatrix4=!0;let jt=Yo;const fr=new z,vi=new jt,O0=new z(0,0,0),k0=new z(1,1,1),_s=new z,Xa=new z,ti=new z,Ju=new jt,Ku=new Zr;class Hi{constructor(e=0,t=0,n=0,s=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let z0=0;const Qu=new z,pr=new Zr,Yi=new jt,qa=new z,ta=new z,B0=new z,V0=new Zr,ed=new z(1,0,0),td=new z(0,1,0),nd=new z(0,0,1),id={type:"added"},G0={type:"removed"},mr={type:"childadded",child:null},dc={type:"childremoved",child:null};class xn extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new z,t=new Hi,n=new Zr,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Mt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ta,qa,this.up):Yi.lookAt(qa,ta,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Yi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),mr.child=e,this.dispatchEvent(mr),mr.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xn.DEFAULT_UP=new z(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tt extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H0={type:"move"};class hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Za={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=uu(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Dt.workingToColorSpace(Un.copy(this),e),Math.round(Ct(Un.r*255,0,255))*65536+Math.round(Ct(Un.g*255,0,255))*256+Math.round(Ct(Un.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Un.copy(this),t);const n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Pn){Dt.workingToColorSpace(Un.copy(this),e);const t=Un.r,n=Un.g,s=Un.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(Za);const n=Sa(vs.h,Za.h,t),s=Sa(vs.s,Za.s,t),r=Sa(vs.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new ut;ut.NAMES=ef;class hu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(e),this.density=t}clone(){return new hu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class W0 extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new z,$i=new z,pc=new z,Ji=new z,gr=new z,xr=new z,sd=new z,mc=new z,gc=new z,xc=new z,_c=new dn,vc=new dn,yc=new dn;class pi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),$i.subVectors(n,t),pc.subVectors(e,t);const a=yi.dot(yi),o=yi.dot($i),c=yi.dot(pc),l=$i.dot($i),u=$i.dot(pc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(a,Ji.y),c.addScaledVector(o,Ji.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return _c.setScalar(0),vc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),$i.subVectors(e,t),yi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return pi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;gr.subVectors(s,n),xr.subVectors(r,n),mc.subVectors(e,n);const c=gr.dot(mc),l=xr.dot(mc);if(c<=0&&l<=0)return t.copy(n);gc.subVectors(e,s);const u=gr.dot(gc),d=xr.dot(gc);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(gr,a);xc.subVectors(e,r);const f=gr.dot(xc),m=xr.dot(xc);if(m>=0&&f<=m)return t.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(xr,o);const p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return sd.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(sd,o);const g=1/(p+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ar{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),$a.subVectors(this.max,na),_r.subVectors(e.a,na),vr.subVectors(e.b,na),yr.subVectors(e.c,na),ys.subVectors(vr,_r),Ms.subVectors(yr,vr),Ws.subVectors(_r,yr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Ws.z,Ws.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Ws.z,0,-Ws.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Ws.y,Ws.x,0];return!Mc(t,_r,vr,yr,$a)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,_r,vr,yr,$a))?!1:(Ja.crossVectors(ys,Ms),t=[Ja.x,Ja.y,Ja.z],Mc(t,_r,vr,yr,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new z,new z,new z,new z,new z,new z,new z,new z],Mi=new z,Ya=new ar,_r=new z,vr=new z,yr=new z,ys=new z,Ms=new z,Ws=new z,na=new z,$a=new z,Ja=new z,js=new z;function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){js.fromArray(i,r);const o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=e.dot(js),l=t.dot(js),u=n.dot(js);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const vn=new z,Ka=new Se;let j0=0;class kn extends rr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class tf extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nf extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const X0=new ar,ia=new z,bc=new z;class or{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):X0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const t=ia.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(bc)),this.expandByPoint(ia.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let q0=0;const li=new jt,Sc=new xn,Mr=new z,ni=new ar,sa=new ar,An=new z;class Ht extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?nf:tf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ni.min,sa.min),ni.expandByPoint(An),An.addVectors(ni.max,sa.max),ni.expandByPoint(An)):(ni.expandByPoint(sa.min),ni.expandByPoint(sa.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)An.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(e,l),An.add(Mr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new z,c[x]=new z;const l=new z,u=new z,d=new z,h=new Se,f=new Se,m=new Se,v=new z,p=new z;function g(x,P,S){l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,S),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,S),u.sub(l),d.sub(l),f.sub(h),m.sub(h);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(T),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),o[x].add(v),o[P].add(v),o[S].add(v),c[x].add(p),c[P].add(p),c[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let x=0,P=_.length;x<P;++x){const S=_[x],T=S.start,O=S.count;for(let F=T,R=T+O;F<R;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new z,b=new z,L=new z,w=new z;function U(x){L.fromBufferAttribute(s,x),w.copy(L);const P=o[x];M.copy(P),M.sub(L.multiplyScalar(L.dot(P))).normalize(),b.crossVectors(w,P);const T=b.dot(c[x])<0?-1:1;a.setXYZW(x,M.x,M.y,M.z,T)}for(let x=0,P=_.length;x<P;++x){const S=_[x],T=S.start,O=S.count;for(let F=T,R=T+O;F<R;F+=3)U(e.getX(F+0)),U(e.getX(F+1)),U(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let g=0;g<u;g++)h[m++]=l[f++]}return new kn(h,u,d)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Z0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jn=new z;class zo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Y0=0;class hs extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Nr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(n.blending=this.blending),this.side!==Ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Kc&&(n.blendDst=this.blendDst),this.blendEquation!==Ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sf extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let br;const ra=new z,Sr=new z,wr=new z,Er=new Se,aa=new Se,rf=new jt,Qa=new z,oa=new z,eo=new z,rd=new Se,wc=new Se,ad=new Se;class $0 extends xn{constructor(e=new sf){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new Ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Z0(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new zo(n,3,0,!1)),br.setAttribute("uv",new zo(n,2,3,!1))}this.geometry=br,this.material=e,this.center=new Se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;to(Qa.set(-.5,-.5,0),wr,a,Sr,s,r),to(oa.set(.5,-.5,0),wr,a,Sr,s,r),to(eo.set(.5,.5,0),wr,a,Sr,s,r),rd.set(0,0),wc.set(1,0),ad.set(1,1);let o=e.ray.intersectTriangle(Qa,oa,eo,!1,ra);if(o===null&&(to(oa.set(-.5,.5,0),wr,a,Sr,s,r),wc.set(0,1),o=e.ray.intersectTriangle(Qa,eo,oa,!1,ra),o===null))return;const c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:pi.getInterpolation(ra,Qa,oa,eo,rd,wc,ad,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function to(i,e,t,n,s,r){Er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*Er.x-s*Er.y,aa.y=s*Er.x+r*Er.y):aa.copy(Er),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(rf)}const Qi=new z,Ec=new z,no=new z,bs=new z,Tc=new z,io=new z,Ac=new z;class af{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(Ec);const r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=bs.dot(this.direction),c=-bs.dot(no),l=bs.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*c-o,h=a*o-c,m=r*u,d>=0)if(h>=-m)if(h<=m){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ec).addScaledVector(no,h),f}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){Tc.subVectors(t,e),io.subVectors(n,e),Ac.crossVectors(Tc,io);let a=this.direction.dot(Ac),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bs.subVectors(this.origin,e);const c=o*this.direction.dot(io.crossVectors(bs,io));if(c<0)return null;const l=o*this.direction.dot(Tc.cross(bs));if(l<0||c+l>a)return null;const u=-o*bs.dot(Ac);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const od=new jt,Xs=new af,so=new or,cd=new z,ro=new z,ao=new z,oo=new z,Cc=new z,co=new z,ld=new z,lo=new z;class $e extends xn{constructor(e=new Ht,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Cc.fromBufferAttribute(d,e),a?co.addScaledVector(Cc,u):co.addScaledVector(Cc.sub(t),u))}t.add(co)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(so.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(so,cd)===null||Xs.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(od.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,L=M;b<L;b+=3){const w=o.getX(b),U=o.getX(b+1),x=o.getX(b+2);s=uo(this,g,e,n,l,u,d,w,U,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);s=uo(this,a,e,n,l,u,d,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,L=M;b<L;b+=3){const w=b,U=b+1,x=b+2;s=uo(this,g,e,n,l,u,d,w,U,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=p,M=p+1,b=p+2;s=uo(this,a,e,n,l,u,d,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function J0(i,e,t,n,s,r,a,o){let c;if(e.side===Zn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ps,o),c===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:i}}function uo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ro),i.getVertexPosition(c,ao),i.getVertexPosition(l,oo);const u=J0(i,e,t,n,ro,ao,oo,ld);if(u){const d=new z;pi.getBarycoord(ld,ro,ao,oo,d),s&&(u.uv=pi.getInterpolatedAttribute(s,o,c,l,d,new Se)),r&&(u.uv1=pi.getInterpolatedAttribute(r,o,c,l,d,new Se)),a&&(u.normal=pi.getInterpolatedAttribute(a,o,c,l,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new z,materialIndex:0};pi.getNormal(ro,ao,oo,h.normal),u.face=h,u.barycoord=d}return u}class fu extends On{constructor(e=null,t=1,n=1,s,r,a,o,c,l=In,u=In,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ud extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Tr=new jt,dd=new jt,ho=[],hd=new ar,K0=new jt,ca=new $e,la=new or;class is extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ud(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),hd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(hd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),la.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),dd.multiplyMatrices(n,Tr),ca.matrixWorld=dd,ca.raycast(e,ho);for(let a=0,o=ho.length;a<o;a++){const c=ho[a];c.instanceId=r,c.object=this,t.push(c)}ho.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ud(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fu(new Float32Array(s*this.count),s,this.count,su,Si));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rc=new z,Q0=new z,em=new Mt;class Zs{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Rc.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new or,tm=new Se(.5,.5),fo=new z;class pu{constructor(e=new Zs,t=new Zs,n=new Zs,s=new Zs,r=new Zs,a=new Zs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],b=r[14],L=r[15];if(s[0].setComponents(l-a,f-u,g-m,L-_).normalize(),s[1].setComponents(l+a,f+u,g+m,L+_).normalize(),s[2].setComponents(l+o,f+d,g+v,L+M).normalize(),s[3].setComponents(l-o,f-d,g-v,L-M).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,f-h,g-p,L-b).normalize();else if(s[4].setComponents(l-c,f-h,g-p,L-b).normalize(),t===Di)s[5].setComponents(l+c,f+h,g+p,L+b).normalize();else if(t===Pa)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);const t=tm.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(fo.x=s.normal.x>0?e.max.x:e.min.x,fo.y=s.normal.y>0?e.max.y:e.min.y,fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class of extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fd=new jt,zl=new af,po=new or,mo=new z;class nm extends xn{constructor(e=new Ht,t=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;fd.copy(s).invert(),zl.copy(e.ray).applyMatrix4(fd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=h,v=f;m<v;m++){const p=l.getX(m);mo.fromBufferAttribute(d,p),pd(mo,p,c,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,v=f;m<v;m++)mo.fromBufferAttribute(d,m),pd(mo,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function pd(i,e,t,n,s,r,a){const o=zl.distanceSqToPoint(i);if(o<t){const c=new z;zl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class cf extends On{constructor(e=[],t=tr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yr extends On{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kr extends On{constructor(e,t,n=Gi,s,r,a,o=In,c=In,l,u=ls,d=1){if(u!==ls&&u!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new du(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class im extends kr{constructor(e,t=Gi,n=tr,s,r,a=In,o=In,c,l=ls){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lf extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ti extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function m(v,p,g,_,M,b,L,w,U,x,P){const S=b/U,T=L/x,O=b/2,F=L/2,R=w/2,C=U+1,N=x+1;let k=0,B=0;const G=new z;for(let ie=0;ie<N;ie++){const le=ie*T-F;for(let ye=0;ye<C;ye++){const J=ye*S-O;G[v]=J*_,G[p]=le*M,G[g]=R,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=w>0?1:-1,u.push(G.x,G.y,G.z),d.push(ye/U),d.push(1-ie/x),k+=1}}for(let ie=0;ie<x;ie++)for(let le=0;le<U;le++){const ye=h+le+C*ie,J=h+le+C*(ie+1),_e=h+(le+1)+C*(ie+1),ve=h+(le+1)+C*ie;c.push(ye,J,ve),c.push(J,_e,ve),B+=6}o.addGroup(f,B,P),f+=B,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mu extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=n*2+r,v=s+1,p=new z,g=new z;for(let _=0;_<=m;_++){let M=0,b=0,L=0,w=0;if(_<=n){const P=_/n,S=P*Math.PI/2;b=-u-e*Math.cos(S),L=e*Math.sin(S),w=-e*Math.cos(S),M=P*d}else if(_<=n+r){const P=(_-n)/r;b=-u+P*t,L=e,w=0,M=d+P*h}else{const P=(_-n-r)/n,S=P*Math.PI/2;b=u+e*Math.sin(S),L=e*Math.cos(S),w=e*Math.sin(S),M=d+h+P*d}const U=Math.max(0,Math.min(1,M/f));let x=0;_===0?x=.5/s:_===m&&(x=-.5/s);for(let P=0;P<=s;P++){const S=P/s,T=S*Math.PI*2,O=Math.sin(T),F=Math.cos(T);g.x=-L*F,g.y=b,g.z=L*O,o.push(g.x,g.y,g.z),p.set(-L*F,w,L*O),p.normalize(),c.push(p.x,p.y,p.z),l.push(S+x,U)}if(_>0){const P=(_-1)*v;for(let S=0;S<s;S++){const T=P+S,O=P+S+1,F=_*v+S,R=_*v+S+1;a.push(T,O,F),a.push(O,R,F)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bo extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new z,u=new Se;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zn extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const v=[],p=n/2;let g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function _(){const b=new z,L=new z;let w=0;const U=(t-e)/n;for(let x=0;x<=r;x++){const P=[],S=x/r,T=S*(t-e)+e;for(let O=0;O<=s;O++){const F=O/s,R=F*c+o,C=Math.sin(R),N=Math.cos(R);L.x=T*C,L.y=-S*n+p,L.z=T*N,d.push(L.x,L.y,L.z),b.set(C,U,N).normalize(),h.push(b.x,b.y,b.z),f.push(F,1-S),P.push(m++)}v.push(P)}for(let x=0;x<s;x++)for(let P=0;P<r;P++){const S=v[P][x],T=v[P+1][x],O=v[P+1][x+1],F=v[P][x+1];(e>0||P!==0)&&(u.push(S,T,F),w+=3),(t>0||P!==r-1)&&(u.push(T,O,F),w+=3)}l.addGroup(g,w,0),g+=w}function M(b){const L=m,w=new Se,U=new z;let x=0;const P=b===!0?e:t,S=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*S,0),h.push(0,S,0),f.push(.5,.5),m++;const T=m;for(let O=0;O<=s;O++){const R=O/s*c+o,C=Math.cos(R),N=Math.sin(R);U.x=P*N,U.y=p*S,U.z=P*C,d.push(U.x,U.y,U.z),h.push(0,S,0),w.x=C*.5+.5,w.y=N*.5*S+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){const F=L+O,R=T+O;b===!0?u.push(R,R+1,F):u.push(R+1,R,F),x+=3}l.addGroup(g,x,b===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends zn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Va extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new z,b=new z,L=new z;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],b),f(t[w+2],L),c(M,b,L,_)}function c(_,M,b,L){const w=L+1,U=[];for(let x=0;x<=w;x++){U[x]=[];const P=_.clone().lerp(b,x/w),S=M.clone().lerp(b,x/w),T=w-x;for(let O=0;O<=T;O++)O===0&&x===w?U[x][O]=P:U[x][O]=P.clone().lerp(S,O/T)}for(let x=0;x<w;x++)for(let P=0;P<2*(w-x)-1;P++){const S=Math.floor(P/2);P%2===0?(h(U[x][S+1]),h(U[x+1][S]),h(U[x][S])):(h(U[x][S+1]),h(U[x+1][S+1]),h(U[x+1][S]))}}function l(_){const M=new z;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){const _=new z;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const b=p(_)/2/Math.PI+.5,L=g(_)/Math.PI+.5;a.push(b,1-L)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){const M=a[_+0],b=a[_+2],L=a[_+4],w=Math.max(M,b,L),U=Math.min(M,b,L);w>.9&&U<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,M){const b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function m(){const _=new z,M=new z,b=new z,L=new z,w=new Se,U=new Se,x=new Se;for(let P=0,S=0;P<r.length;P+=9,S+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(a[S+0],a[S+1]),U.set(a[S+2],a[S+3]),x.set(a[S+4],a[S+5]),L.copy(_).add(M).add(b).divideScalar(3);const T=p(L);v(w,S+0,_,T),v(U,S+2,M,T),v(x,S+4,b,T)}}function v(_,M,b,L){L<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=L/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.vertices,e.indices,e.radius,e.detail)}}class gu extends Va{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gu(e.radius,e.detail)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Se:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,s=[],r=[],a=[],o=new z,c=new jt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xu extends Wi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sm extends xu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _u(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const md=new z,gd=new z,Pc=new _u,Ic=new _u,Lc=new _u;class cr extends Wi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(gd.subVectors(s[0],s[1]).add(s[0]),l=gd);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(md.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=md),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Pc.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,v,p),Ic.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,v,p),Lc.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,v,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Ic.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Lc.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Lc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function rm(i,e){const t=1-i;return t*t*e}function am(i,e){return 2*(1-i)*i*e}function om(i,e){return i*i*e}function wa(i,e,t,n){return rm(i,e)+am(i,t)+om(i,n)}function cm(i,e){const t=1-i;return t*t*t*e}function lm(i,e){const t=1-i;return 3*t*t*i*e}function um(i,e){return 3*(1-i)*i*i*e}function dm(i,e){return i*i*i*e}function Ea(i,e,t,n,s){return cm(i,e)+lm(i,t)+um(i,n)+dm(i,s)}class uf extends Wi{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hm extends Wi{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y),Ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class df extends Wi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fm extends Wi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hf extends Wi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends Wi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pf extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(xd(o,c.x,l.x,u.x,d.x),xd(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Se().fromArray(s))}return this}}var Vo=Object.freeze({__proto__:null,ArcCurve:sm,CatmullRomCurve3:cr,CubicBezierCurve:uf,CubicBezierCurve3:hm,EllipseCurve:xu,LineCurve:df,LineCurve3:fm,QuadraticBezierCurve:hf,QuadraticBezierCurve3:ff,SplineCurve:pf});class pm extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Vo[s.type]().fromJSON(s))}return this}}class Bl extends pm{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new df(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new hf(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new uf(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new xu(e,t,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class zr extends Bl{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Bl().fromJSON(s))}return this}}function mm(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=mf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ym(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){const f=i[h],m=i[h+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>d&&(d=m)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return La(r,a,t,o,c,l,0),a}function mf(i,e,t,n,s){let r;if(s===Im(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_d(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_d(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(Da(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||on(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function La(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Em(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?xm(i,n,s,r):gm(i)){e.push(c.i,i.i,l.i),Da(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=_m(ir(i),e),La(i,e,t,n,s,r,2)):a===2&&vm(i,e,t,n,s,r):La(ir(i),e,t,n,s,r,1);break}}}function gm(i){const e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&xa(s,o,r,c,a,l,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xm(i,e,t,n){const s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),m=Math.min(u,d,h),v=Math.max(o,c,l),p=Math.max(u,d,h),g=Vl(f,m,e,t,n),_=Vl(v,p,e,t,n);let M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&xa(o,u,c,d,l,h,M.x,M.y)&&on(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&xa(o,u,c,d,l,h,b.x,b.y)&&on(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&xa(o,u,c,d,l,h,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&xa(o,u,c,d,l,h,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _m(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Br(n,s)&&xf(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Da(t),Da(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function vm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let c=_f(a,o);a=ir(a,a.next),c=ir(c,c.next),La(a,e,t,n,s,r,0),La(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ym(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=mf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Am(l))}s.sort(Mm);for(let r=0;r<s.length;r++)t=bm(s[r],t);return t}function Mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bm(i,e){const t=Sm(i,e);if(!t)return e;const n=_f(t,i);return ir(n,n.next),ir(t,t.next)}function Sm(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Br(i,t))return t;do{if(Br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&gf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&wm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function wm(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function Em(i,e,t,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Am(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function xa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gf(i,e,t,n,s,r,a,o)}function Cm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rm(i,e)&&(Na(i,e)&&Na(e,i)&&Pm(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||Br(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Br(i,e){return i.x===e.x&&i.y===e.y}function xf(i,e,t,n){const s=xo(on(i,e,t)),r=xo(on(i,e,n)),a=xo(on(t,n,i)),o=xo(on(t,n,e));return!!(s!==r&&a!==o||s===0&&go(i,t,e)||r===0&&go(i,n,e)||a===0&&go(t,i,n)||o===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xo(i){return i>0?1:i<0?-1:0}function Rm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function Pm(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _f(i,e){const t=Gl(i.i,i.x,i.y),n=Gl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _d(i,e,t,n){const s=Gl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Lm{static triangulate(e,t,n=2){return mm(e,t,n)}}class ss{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ss.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];vd(e),yd(n,e);let a=e.length;t.forEach(vd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yd(n,t[c]);const o=Lm.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function vd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class vu extends Ht{constructor(e=new zr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Nm;let M,b=!1,L,w,U,x;if(g){M=g.getSpacedPoints(u),b=!0,h=!1;const W=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(u,W),w=new z,U=new z,x=new z}h||(p=0,f=0,m=0,v=0);const P=o.extractPoints(l);let S=P.shape;const T=P.holes;if(!ss.isClockWise(S)){S=S.reverse();for(let W=0,ue=T.length;W<ue;W++){const ce=T[W];ss.isClockWise(ce)&&(T[W]=ce.reverse())}}function F(W){const ce=10000000000000001e-36;let Ee=W[0];for(let me=1;me<=W.length;me++){const Be=me%W.length,A=W[Be],je=A.x-Ee.x,Oe=A.y-Ee.y,Xe=je*je+Oe*Oe,he=Math.max(Math.abs(A.x),Math.abs(A.y),Math.abs(Ee.x),Math.abs(Ee.y)),lt=ce*he*he;if(Xe<=lt){W.splice(Be,1),me--;continue}Ee=A}}F(S),T.forEach(F);const R=T.length,C=S;for(let W=0;W<R;W++){const ue=T[W];S=S.concat(ue)}function N(W,ue,ce){return ue||Nt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ue,ce)}const k=S.length;function B(W,ue,ce){let Ee,me,Be;const A=W.x-ue.x,je=W.y-ue.y,Oe=ce.x-W.x,Xe=ce.y-W.y,he=A*A+je*je,lt=A*Xe-je*Oe;if(Math.abs(lt)>Number.EPSILON){const D=Math.sqrt(he),y=Math.sqrt(Oe*Oe+Xe*Xe),H=ue.x-je/D,K=ue.y+A/D,fe=ce.x-Xe/y,we=ce.y+Oe/y,Ce=((fe-H)*Xe-(we-K)*Oe)/(A*Xe-je*Oe);Ee=H+A*Ce-W.x,me=K+je*Ce-W.y;const Q=Ee*Ee+me*me;if(Q<=2)return new Se(Ee,me);Be=Math.sqrt(Q/2)}else{let D=!1;A>Number.EPSILON?Oe>Number.EPSILON&&(D=!0):A<-Number.EPSILON?Oe<-Number.EPSILON&&(D=!0):Math.sign(je)===Math.sign(Xe)&&(D=!0),D?(Ee=-je,me=A,Be=Math.sqrt(he)):(Ee=A,me=je,Be=Math.sqrt(he/2))}return new Se(Ee/Be,me/Be)}const G=[];for(let W=0,ue=C.length,ce=ue-1,Ee=W+1;W<ue;W++,ce++,Ee++)ce===ue&&(ce=0),Ee===ue&&(Ee=0),G[W]=B(C[W],C[ce],C[Ee]);const ie=[];let le,ye=G.concat();for(let W=0,ue=R;W<ue;W++){const ce=T[W];le=[];for(let Ee=0,me=ce.length,Be=me-1,A=Ee+1;Ee<me;Ee++,Be++,A++)Be===me&&(Be=0),A===me&&(A=0),le[Ee]=B(ce[Ee],ce[Be],ce[A]);ie.push(le),ye=ye.concat(le)}let J;if(p===0)J=ss.triangulateShape(C,T);else{const W=[],ue=[];for(let ce=0;ce<p;ce++){const Ee=ce/p,me=f*Math.cos(Ee*Math.PI/2),Be=m*Math.sin(Ee*Math.PI/2)+v;for(let A=0,je=C.length;A<je;A++){const Oe=N(C[A],G[A],Be);Re(Oe.x,Oe.y,-me),Ee===0&&W.push(Oe)}for(let A=0,je=R;A<je;A++){const Oe=T[A];le=ie[A];const Xe=[];for(let he=0,lt=Oe.length;he<lt;he++){const D=N(Oe[he],le[he],Be);Re(D.x,D.y,-me),Ee===0&&Xe.push(D)}Ee===0&&ue.push(Xe)}}J=ss.triangulateShape(W,ue)}const _e=J.length,ve=m+v;for(let W=0;W<k;W++){const ue=h?N(S[W],ye[W],ve):S[W];b?(U.copy(L.normals[0]).multiplyScalar(ue.x),w.copy(L.binormals[0]).multiplyScalar(ue.y),x.copy(M[0]).add(U).add(w),Re(x.x,x.y,x.z)):Re(ue.x,ue.y,0)}for(let W=1;W<=u;W++)for(let ue=0;ue<k;ue++){const ce=h?N(S[ue],ye[ue],ve):S[ue];b?(U.copy(L.normals[W]).multiplyScalar(ce.x),w.copy(L.binormals[W]).multiplyScalar(ce.y),x.copy(M[W]).add(U).add(w),Re(x.x,x.y,x.z)):Re(ce.x,ce.y,d/u*W)}for(let W=p-1;W>=0;W--){const ue=W/p,ce=f*Math.cos(ue*Math.PI/2),Ee=m*Math.sin(ue*Math.PI/2)+v;for(let me=0,Be=C.length;me<Be;me++){const A=N(C[me],G[me],Ee);Re(A.x,A.y,d+ce)}for(let me=0,Be=T.length;me<Be;me++){const A=T[me];le=ie[me];for(let je=0,Oe=A.length;je<Oe;je++){const Xe=N(A[je],le[je],Ee);b?Re(Xe.x,Xe.y+M[u-1].y,M[u-1].x+ce):Re(Xe.x,Xe.y,d+ce)}}}X(),te();function X(){const W=s.length/3;if(h){let ue=0,ce=k*ue;for(let Ee=0;Ee<_e;Ee++){const me=J[Ee];ge(me[2]+ce,me[1]+ce,me[0]+ce)}ue=u+p*2,ce=k*ue;for(let Ee=0;Ee<_e;Ee++){const me=J[Ee];ge(me[0]+ce,me[1]+ce,me[2]+ce)}}else{for(let ue=0;ue<_e;ue++){const ce=J[ue];ge(ce[2],ce[1],ce[0])}for(let ue=0;ue<_e;ue++){const ce=J[ue];ge(ce[0]+k*u,ce[1]+k*u,ce[2]+k*u)}}n.addGroup(W,s.length/3-W,0)}function te(){const W=s.length/3;let ue=0;se(C,ue),ue+=C.length;for(let ce=0,Ee=T.length;ce<Ee;ce++){const me=T[ce];se(me,ue),ue+=me.length}n.addGroup(W,s.length/3-W,1)}function se(W,ue){let ce=W.length;for(;--ce>=0;){const Ee=ce;let me=ce-1;me<0&&(me=W.length-1);for(let Be=0,A=u+p*2;Be<A;Be++){const je=k*Be,Oe=k*(Be+1),Xe=ue+Ee+je,he=ue+me+je,lt=ue+me+Oe,D=ue+Ee+Oe;re(Xe,he,lt,D)}}}function Re(W,ue,ce){c.push(W),c.push(ue),c.push(ce)}function ge(W,ue,ce){be(W),be(ue),be(ce);const Ee=s.length/3,me=_.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);Me(me[0]),Me(me[1]),Me(me[2])}function re(W,ue,ce,Ee){be(W),be(ue),be(Ee),be(ue),be(ce),be(Ee);const me=s.length/3,Be=_.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Me(Be[0]),Me(Be[1]),Me(Be[3]),Me(Be[1]),Me(Be[2]),Me(Be[3])}function be(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function Me(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vo[s.type]().fromJSON(s)),new vu(n,e.options)}}const Nm={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Se(r,a),new Se(o,c),new Se(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Se(a,1-c),new Se(l,1-d),new Se(h,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(u,1-d),new Se(f,1-m),new Se(p,1-g)]}};function Dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ko extends Va{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ko(e.radius,e.detail)}}class yu extends Ht{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,d=new z,h=new Se,f=new z,m=new z,v=new z;let p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){const M=n+_*u*s,b=Math.sin(M),L=Math.cos(M);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*b,d.y=e[w].y,d.z=e[w].x*L,a.push(d.x,d.y,d.z),h.x=_/t,h.y=w/(e.length-1),o.push(h.x,h.y);const U=c[3*w+0]*b,x=c[3*w+1],P=c[3*w+0]*L;l.push(U,x,P)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){const b=M+_*e.length,L=b,w=b+e.length,U=b+e.length+1,x=b+1;r.push(L,w,x),r.push(U,x,w)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yu(e.points,e.segments,e.phiStart,e.phiLength)}}class lr extends Va{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lr(e.radius,e.detail)}}class Ui extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<u;g++){const _=g*h-a;for(let M=0;M<l;M++){const b=M*d-r;m.push(b,-_,0),v.push(0,0,1),p.push(M/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const M=_+l*g,b=_+l*(g+1),L=_+1+l*(g+1),w=_+1+l*g;f.push(M,b,w),f.push(b,L,w)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class es extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/s,f=new z,m=new Se;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let v=0;v<s;v++){const p=v*(n+1);for(let g=0;g<n;g++){const _=g+p,M=_,b=_+n+1,L=_+n+2,w=_+1;o.push(M,b,w),o.push(b,L,w)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ua extends Ht{constructor(e=new zr([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(a,2));function l(u){const d=s.length/3,h=u.extractPoints(t);let f=h.shape;const m=h.holes;ss.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const _=m[p];ss.isClockWise(_)===!0&&(m[p]=_.reverse())}const v=ss.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){const _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){const _=v[p],M=_[0]+d,b=_[1]+d,L=_[2]+d;n.push(M,b,L),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Um(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Ua(n,e.curveSegments)}}function Um(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Vn extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new z,h=new z,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const _=[],M=g/n;let b=0;g===0&&a===0?b=.5/t:g===n&&c===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){const w=L/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(w+b,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const M=u[g][_+1],b=u[g][_],L=u[g+1][_],w=u[g+1][_+1];(g!==0||a>0)&&f.push(M,b,w),(g!==n-1||c<Math.PI)&&f.push(b,L,w)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bn extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],d=[],h=new z,f=new z,m=new z;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let g=0;g<=s;g++){const _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const g=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,b=(s+1)*v+p;c.push(g,_,b),c.push(_,M,b)}this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ds extends Ht{constructor(e=new ff(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new z,c=new z,l=new Se;let u=new z;const d=[],h=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),_(),g()}function p(M){u=e.getPointAt(M/t,u);const b=a.normals[M],L=a.binormals[M];for(let w=0;w<=s;w++){const U=w/s*Math.PI*2,x=Math.sin(U),P=-Math.cos(U);c.x=P*b.x+x*L.x,c.y=P*b.y+x*L.y,c.z=P*b.z+x*L.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){const L=(s+1)*(M-1)+(b-1),w=(s+1)*M+(b-1),U=(s+1)*M+b,x=(s+1)*(M-1)+b;m.push(L,w,x),m.push(w,U,x)}}function _(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)l.x=M/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ds(new Vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Vr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Md(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){const e={};for(let t=0;t<i.length;t++){const n=Vr(i[t]);for(const s in n)e[s]=n[s]}return e}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Om={clone:Vr,merge:Xn};var km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=Fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bm extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ri extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vm extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gr extends hs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ut(16777215),this.specular=new ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bi extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gm extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hm extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yf extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Wm extends yf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Nc=new jt,bd=new z,Sd=new z;class jm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pu,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Pa||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _o=new z,vo=new Zr,Ri=new z;class Mf extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,vo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(_o,vo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new z,wd=new Se,Ed=new Se;class hi extends Mf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Ed),t.subVectors(Ed,wd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Mu extends Mf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xm extends jm{constructor(){super(new Mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qm extends yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Xm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ar=-90,Cr=1;class Zm extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hi(Ar,Cr,e,t);s.layers=this.layers,this.add(s);const r=new hi(Ar,Cr,e,t);r.layers=this.layers,this.add(r);const a=new hi(Ar,Cr,e,t);a.layers=this.layers,this.add(a);const o=new hi(Ar,Cr,e,t);o.layers=this.layers,this.add(o);const c=new hi(Ar,Cr,e,t);c.layers=this.layers,this.add(c);const l=new hi(Ar,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ym extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Lu=class Lu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Lu.prototype.isMatrix2=!0;let Td=Lu;function Ad(i,e,t,n){const s=$m(n);switch(t){case Yh:return i*e;case su:return i*e/s.components*s.byteLength;case ru:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case au:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case wi:return i*e*4/s.components*s.byteLength;case ou:return i*e*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(e,8)/2;case dl:case hl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case No:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Do:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $m(i){switch(i){case ii:case jh:return{byteLength:1,components:1};case Aa:case Xh:case cs:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case Gi:case tu:case Si:return{byteLength:4,components:1};case qh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);function bf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jm(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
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
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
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
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,x1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Km,alphahash_pars_fragment:Qm,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:hg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:_g,color_pars_vertex:vg,color_vertex:yg,common:Mg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Wg,envmap_vertex:Dg,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:kg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Hg,lights_toon_fragment:jg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Yg,lights_physical_pars_fragment:$g,lights_fragment_begin:Jg,lights_fragment_maps:Kg,lights_fragment_end:Qg,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:ux,morphinstance_vertex:dx,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:_x,normal_pars_vertex:vx,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Cx,project_vertex:Rx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:kx,skinning_pars_vertex:zx,skinning_vertex:Bx,skinnormal_vertex:Vx,specularmap_fragment:Gx,specularmap_pars_fragment:Hx,tonemapping_fragment:Wx,tonemapping_pars_fragment:jx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Zx,uv_pars_vertex:Yx,uv_vertex:$x,worldpos_vertex:Jx,background_vert:Kx,background_frag:Qx,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:a1,distance_frag:o1,equirect_vert:c1,equirect_frag:l1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:h1,meshbasic_frag:f1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:x1,meshnormal_vert:_1,meshnormal_frag:v1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:b1,meshphysical_frag:S1,meshtoon_vert:w1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:C1,shadow_frag:R1,sprite_vert:P1,sprite_frag:I1},We={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ni={basic:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Xn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Xn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ut(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Xn([We.points,We.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Xn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Xn([We.common,We.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Xn([We.sprite,We.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Xn([We.common,We.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Xn([We.lights,We.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Ni.physical={uniforms:Xn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const yo={r:0,b:0,g:0},L1=new jt,Sf=new Mt;Sf.set(-1,0,0,0,1,0,0,0,1);function N1(i,e,t,n,s,r){const a=new ut(0);let o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const b=_.backgroundBlurriness>0;M=e.get(M,b)}return M}function m(_){let M=!1;const b=f(_);b===null?p(a,o):b&&b.isColor&&(p(b,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){const b=f(M);b&&(b.isCubeTexture||b.mapping===Jo)?(l===void 0&&(l=new $e(new Ti(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Vr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,w,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sf),l.material.toneMapped=Dt.getTransfer(b.colorSpace)!==qt,(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new $e(new Ui(2,2),new mi({name:"BackgroundMaterial",uniforms:Vr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(b.colorSpace)!==qt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(yo,vf(i)),t.buffers.color.setClear(yo.r,yo.g,yo.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:v,dispose:g}}function D1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(T,O,F,R,C){let N=!1;const k=d(T,R,F,O);r!==k&&(r=k,l(r.object)),N=f(T,R,F,C),N&&m(T,R,F,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(T,O,F,R),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,O,F,R){const C=R.wireframe===!0;let N=n[O.id];N===void 0&&(N={},n[O.id]=N);const k=T.isInstancedMesh===!0?T.id:0;let B=N[k];B===void 0&&(B={},N[k]=B);let G=B[F.id];G===void 0&&(G={},B[F.id]=G);let ie=G[C];return ie===void 0&&(ie=h(c()),G[C]=ie),ie}function h(T){const O=[],F=[],R=[];for(let C=0;C<t;C++)O[C]=0,F[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:R,object:T,attributes:{},index:null}}function f(T,O,F,R){const C=r.attributes,N=O.attributes;let k=0;const B=F.getAttributes();for(const G in B)if(B[G].location>=0){const le=C[G];let ye=N[G];if(ye===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor)),le===void 0||le.attribute!==ye||ye&&le.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function m(T,O,F,R){const C={},N=O.attributes;let k=0;const B=F.getAttributes();for(const G in B)if(B[G].location>=0){let le=N[G];le===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(le=T.instanceColor));const ye={};ye.attribute=le,le&&le.data&&(ye.data=le.data),C[G]=ye,k++}r.attributes=C,r.attributesNum=k,r.index=R}function v(){const T=r.newAttributes;for(let O=0,F=T.length;O<F;O++)T[O]=0}function p(T){g(T,0)}function g(T,O){const F=r.newAttributes,R=r.enabledAttributes,C=r.attributeDivisors;F[T]=1,R[T]===0&&(i.enableVertexAttribArray(T),R[T]=1),C[T]!==O&&(i.vertexAttribDivisor(T,O),C[T]=O)}function _(){const T=r.newAttributes,O=r.enabledAttributes;for(let F=0,R=O.length;F<R;F++)O[F]!==T[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function M(T,O,F,R,C,N,k){k===!0?i.vertexAttribIPointer(T,O,F,C,N):i.vertexAttribPointer(T,O,F,R,C,N)}function b(T,O,F,R){v();const C=R.attributes,N=F.getAttributes(),k=O.defaultAttributeValues;for(const B in N){const G=N[B];if(G.location>=0){let ie=C[B];if(ie===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor)),ie!==void 0){const le=ie.normalized,ye=ie.itemSize,J=e.get(ie);if(J===void 0)continue;const _e=J.buffer,ve=J.type,X=J.bytesPerElement,te=ve===i.INT||ve===i.UNSIGNED_INT||ie.gpuType===tu;if(ie.isInterleavedBufferAttribute){const se=ie.data,Re=se.stride,ge=ie.offset;if(se.isInstancedInterleavedBuffer){for(let re=0;re<G.locationSize;re++)g(G.location+re,se.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<G.locationSize;re++)p(G.location+re);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let re=0;re<G.locationSize;re++)M(G.location+re,ye/G.locationSize,ve,le,Re*X,(ge+ye/G.locationSize*re)*X,te)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)g(G.location+se,ie.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<G.locationSize;se++)p(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let se=0;se<G.locationSize;se++)M(G.location+se,ye/G.locationSize,ve,le,ye*X,ye/G.locationSize*se*X,te)}}else if(k!==void 0){const le=k[B];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(G.location,le);break;case 3:i.vertexAttrib3fv(G.location,le);break;case 4:i.vertexAttrib4fv(G.location,le);break;default:i.vertexAttrib1fv(G.location,le)}}}}_()}function L(){P();for(const T in n){const O=n[T];for(const F in O){const R=O[F];for(const C in R){const N=R[C];for(const k in N)u(N[k].object),delete N[k];delete R[C]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const O=n[T.id];for(const F in O){const R=O[F];for(const C in R){const N=R[C];for(const k in N)u(N[k].object),delete N[k];delete R[C]}}delete n[T.id]}function U(T){for(const O in n){const F=n[O];for(const R in F){const C=F[R];if(C[T.id]===void 0)continue;const N=C[T.id];for(const k in N)u(N[k].object),delete N[k];delete C[T.id]}}}function x(T){for(const O in n){const F=n[O],R=T.isInstancedMesh===!0?T.id:0,C=F[R];if(C!==void 0){for(const N in C){const k=C[N];for(const B in k)u(k[B].object),delete k[B];delete C[N]}delete F[R],Object.keys(F).length===0&&delete n[O]}}}function P(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function U1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==wi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const x=U===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ii&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Si&&!x)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(pt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:L,samples:w}}function O1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Zs,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?u(null):l();else{const _=r?0:n,M=_*4;let b=g.clippingState||null;c.value=b,b=u(m,h,M,f);for(let L=0;L!==M;++L)b[L]=t[L];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,b=f;M!==v;++M,b+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const As=4,Cd=[.125,.215,.35,.446,.526,.582],$s=20,k1=256,ua=new Mu,Rd=new ut;let Dc=null,Uc=0,Fc=0,Oc=!1;const z1=new z;class Pd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=z1}=r;Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Fc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:cs,format:wi,colorSpace:Uo,depthBuffer:!1},s=Id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B1(r)),this._blurMaterial=G1(r,e,t),this._ggxMaterial=V1(r,e,t)}return s}_compileMaterial(e){const t=new $e(new Ht,e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,n,s,r){const c=new hi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Rd),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Ti,new Ot({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let g=!1;const _=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,g=!0):(p.color.copy(Rd),g=!0);for(let M=0;M<6;M++){const b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const L=this._cubeSize;Rr(s,b*L,M>2?L:0,L,L),d.setRenderTarget(s),g&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===tr||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:m}=this,v=this._sizeLods[n],p=3*v*(n>m-As?n-m+As:0),g=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,Rr(r,p,g,3*v,2*v),s.setRenderTarget(r),s.render(o,ua),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Rr(e,p,g,3*v,2*v),s.setRenderTarget(e),s.render(o,ua)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Nt("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[s];d.material=l;const h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$s-1),v=r/m,p=isFinite(r)?1+Math.floor(u*v):$s;p>$s&&pt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$s}`);const g=[];let _=0;for(let U=0;U<$s;++U){const x=U/v,P=Math.exp(-x*x/2);g.push(P),U===0?_+=P:U<p&&(_+=2*P)}for(let U=0;U<g.length;U++)g[U]=g[U]/_;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=m,h.mipInt.value=M-n;const b=this._sizeLods[s],L=3*b*(s>M-As?s-M+As:0),w=4*(this._cubeSize-b);Rr(t,L,w,3*b,2*b),c.setRenderTarget(t),c.render(d,ua)}}function B1(i){const e=[],t=[],n=[];let s=i;const r=i-As+1+Cd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-As?c=Cd[a-i+As-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,v=3,p=2,g=1,_=new Float32Array(v*m*f),M=new Float32Array(p*m*f),b=new Float32Array(g*m*f);for(let w=0;w<f;w++){const U=w%3*2/3-1,x=w>2?0:-1,P=[U,x,0,U+2/3,x,0,U+2/3,x+1,0,U,x,0,U+2/3,x+1,0,U,x+1,0];_.set(P,v*m*w),M.set(h,p*m*w);const S=[w,w,w,w,w,w];b.set(S,g*m*w)}const L=new Ht;L.setAttribute("position",new kn(_,v)),L.setAttribute("uv",new kn(M,p)),L.setAttribute("faceIndex",new kn(b,g)),n.push(new $e(L,null)),s>As&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Id(i,e,t){const n=new zi(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function V1(i,e,t){return new mi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:k1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function G1(i,e,t){const n=new Float32Array($s),s=new z(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Ld(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Nd(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}class wf extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:rs});r.uniforms.tEquirect.value=t;const a=new $e(s,r),o=t.minFilter;return t.minFilter===Ts&&(t.minFilter=Ln),new Zm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function H1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===sc||f===rc)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new wf(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,m=f===sc||f===rc,v=f===tr||f===Or;if(m||v){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Pd(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const _=h.image;return m&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Pd(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===sc?h.mapping=tr:f===rc&&(h.mapping=Or),h}function c(h){let f=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&f++;return f===m}function l(h){const f=h.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function W1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&kl("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,m=d.attributes.position;let v=0;if(m===void 0)return;if(f!==null){const _=f.array;v=f.version;for(let M=0,b=_.length;M<b;M+=3){const L=_[M+0],w=_[M+1],U=_[M+2];h.push(L,w,w,U,U,L)}}else{const _=m.array;v=m.version;for(let M=0,b=_.length/3-1;M<b;M+=3){const L=M+0,w=M+1,U=M+2;h.push(L,w,w,U,U,L)}}const p=new(m.count>=65535?nf:tf)(h,1);p.version=v;const g=r.get(d);g&&e.remove(g),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function X1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function q1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,e,t){const n=new WeakMap,s=new dn;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let P=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*L*4*d),U=new Kh(w,b,L,d);U.type=Si,U.needsUpdate=!0;const x=M*4;for(let S=0;S<d;S++){const T=p[S],O=g[S],F=_[S],R=b*L*4*S;for(let C=0;C<T.count;C++){const N=C*x;f===!0&&(s.fromBufferAttribute(T,C),w[R+N+0]=s.x,w[R+N+1]=s.y,w[R+N+2]=s.z,w[R+N+3]=0),m===!0&&(s.fromBufferAttribute(O,C),w[R+N+4]=s.x,w[R+N+5]=s.y,w[R+N+6]=s.z,w[R+N+7]=0),v===!0&&(s.fromBufferAttribute(F,C),w[R+N+8]=s.x,w[R+N+9]=s.y,w[R+N+10]=s.z,w[R+N+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:U,size:new Se(b,L)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Y1(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const $1={[kh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function J1(i,e,t,n,s){const r=new zi(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new kr(e,t):void 0}),a=new zi(e,t,{type:cs,depthBuffer:!1,stencilBuffer:!1}),o=new Ht;o.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ct([0,2,0,0,2,0],2));const c=new Bm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new $e(o,c),u=new Mu(-1,1,1,-1,0,1);let d=null,h=null,f=!1,m,v=null,p=[],g=!1;this.setSize=function(_,M){r.setSize(_,M),a.setSize(_,M);for(let b=0;b<p.length;b++){const L=p[b];L.setSize&&L.setSize(_,M)}},this.setEffects=function(_){p=_,g=p.length>0&&p[0].isRenderPass===!0;const M=r.width,b=r.height;for(let L=0;L<p.length;L++){const w=p[L];w.setSize&&w.setSize(M,b)}},this.begin=function(_,M){if(f||_.toneMapping===Oi&&p.length===0)return!1;if(v=M,M!==null){const b=M.width,L=M.height;(r.width!==b||r.height!==L)&&this.setSize(b,L)}return g===!1&&_.setRenderTarget(r),m=_.toneMapping,_.toneMapping=Oi,!0},this.hasRenderPass=function(){return g},this.end=function(_,M){_.toneMapping=m,f=!0;let b=r,L=a;for(let w=0;w<p.length;w++){const U=p[w];if(U.enabled!==!1&&(U.render(_,L,b,M),U.needsSwap!==!1)){const x=b;b=L,L=x}}if(d!==_.outputColorSpace||h!==_.toneMapping){d=_.outputColorSpace,h=_.toneMapping,c.defines={},Dt.getTransfer(d)===qt&&(c.defines.SRGB_TRANSFER="");const w=$1[h];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(v),_.render(l,u),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const Ef=new On,Hl=new kr(1,1),Tf=new Kh,Af=new F0,Cf=new cf,Dd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),kd=new Float32Array(4);function $r(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function n_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Tn(t,n)}}function i_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Tn(t,n)}}function s_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Tn(t,n)}}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function l_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function d_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hl.compareFunction=t.isReversedDepthBuffer()?lu:cu,r=Hl):r=Ef,t.setTexture2D(e||r,s)}function p_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Af,s)}function m_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cf,s)}function g_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tf,s)}function x_(i){switch(i){case 5126:return K1;case 35664:return Q1;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return u_;case 36295:return d_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function __(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){const t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function y_(i,e){const t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){const t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function b_(i,e){const t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){const t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w_(i,e){const t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function C_(i,e){i.uniform4iv(this.addr,e)}function R_(i,e){i.uniform1uiv(this.addr,e)}function P_(i,e){i.uniform2uiv(this.addr,e)}function I_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){const n=this.cache,s=e.length,r=ec(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hl:a=Ef;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D_(i,e,t){const n=this.cache,s=e.length,r=ec(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function U_(i,e,t){const n=this.cache,s=e.length,r=ec(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cf,r[a])}function F_(i,e,t){const n=this.cache,s=e.length,r=ec(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function O_(i){switch(i){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}class k_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}}class z_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}}class B_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const kc=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function V_(i,e,t){const n=i.name,s=n.length;for(kc.lastIndex=0;;){const r=kc.exec(n),a=kc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zd(t,l===void 0?new k_(o,i,e):new z_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new B_(o),zd(t,d)),t=d}}}class Co{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);V_(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const G_=37297;let H_=0;function W_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vd=new Mt;function j_(i){Dt._getMatrix(Vd,Dt.workingColorSpace,i);const e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(e),o)}else return r}function X_(i,e){const t=j_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const q_={[kh]:"Linear",[zh]:"Reinhard",[Bh]:"Cineon",[eu]:"ACESFilmic",[Gh]:"AgX",[Hh]:"Neutral",[Vh]:"Custom"};function Z_(i,e){const t=q_[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mo=new z;function Y_(){Dt.getLuminanceCoefficients(Mo);const i=Mo.x.toFixed(4),e=Mo.y.toFixed(4),t=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function J_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _a(i){return i!==""}function Hd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(Q_,tv)}const ev=new Map;function tv(i,e){let t=At[e];if(t===void 0){const n=ev.get(e);if(n!==void 0)t=At[n],pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(nv,iv)}function iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const sv={[Ma]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function rv(i){return sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const av={[tr]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE",[Jo]:"ENVMAP_TYPE_CUBE_UV"};function ov(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":av[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const cv={[Or]:"ENVMAP_MODE_REFRACTION"};function lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uv={[$o]:"ENVMAP_BLENDING_MULTIPLY",[e0]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function hv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=rv(t),l=ov(t),u=lv(t),d=dv(t),h=hv(t),f=$_(t),m=J_(r),v=s.createProgram();let p,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(p=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?At.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=Wl(a),a=Hd(a,t),a=Wd(a,t),o=Wl(o),o=Hd(o,t),o=Wd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=_+p+a,b=_+g+o,L=Bd(s,s.VERTEX_SHADER,M),w=Bd(s,s.FRAGMENT_SHADER,b);s.attachShader(v,L),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(T){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(L)||"",R=s.getShaderInfoLog(w)||"",C=O.trim(),N=F.trim(),k=R.trim();let B=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,w);else{const ie=Gd(s,L,"vertex"),le=Gd(s,w,"fragment");Nt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+ie+`
`+le)}else C!==""?pt("WebGLProgram: Program Info Log:",C):(N===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:B,programLog:C,vertexShader:{log:N,prefix:p},fragmentShader:{log:k,prefix:g}})}s.deleteShader(L),s.deleteShader(w),x=new Co(s,v),P=K_(s,v)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,G_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=w,this}let pv=0;class mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gv(e),t.set(e,n)),n}}class gv{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}}function xv(i){return i===nr||i===No||i===Do}function _v(i,e,t,n,s,r){const a=new Qh,o=new mv,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,P,S,T,O,F){const R=T.fog,C=O.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||N,k),G=B&&B.mapping===Jo?B.image.height:null,ie=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const le=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ye=le!==void 0?le.length:0;let J=0;C.morphAttributes.position!==void 0&&(J=1),C.morphAttributes.normal!==void 0&&(J=2),C.morphAttributes.color!==void 0&&(J=3);let _e,ve,X,te;if(ie){const mt=Ni[ie];_e=mt.vertexShader,ve=mt.fragmentShader}else _e=x.vertexShader,ve=x.fragmentShader,o.update(x),X=o.getVertexShaderID(x),te=o.getFragmentShaderID(x);const se=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),ge=O.isInstancedMesh===!0,re=O.isBatchedMesh===!0,be=!!x.map,Me=!!x.matcap,W=!!B,ue=!!x.aoMap,ce=!!x.lightMap,Ee=!!x.bumpMap,me=!!x.normalMap,Be=!!x.displacementMap,A=!!x.emissiveMap,je=!!x.metalnessMap,Oe=!!x.roughnessMap,Xe=x.anisotropy>0,he=x.clearcoat>0,lt=x.dispersion>0,D=x.iridescence>0,y=x.sheen>0,H=x.transmission>0,K=Xe&&!!x.anisotropyMap,fe=he&&!!x.clearcoatMap,we=he&&!!x.clearcoatNormalMap,Ce=he&&!!x.clearcoatRoughnessMap,Q=D&&!!x.iridescenceMap,pe=D&&!!x.iridescenceThicknessMap,Ve=y&&!!x.sheenColorMap,Je=y&&!!x.sheenRoughnessMap,Fe=!!x.specularMap,Ne=!!x.specularColorMap,dt=!!x.specularIntensityMap,yt=H&&!!x.transmissionMap,wt=H&&!!x.thicknessMap,V=!!x.gradientMap,Pe=!!x.alphaMap,ae=x.alphaTest>0,Ge=!!x.alphaHash,De=!!x.extensions;let xe=Oi;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ke={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:ve,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:re,batchingColor:re&&O._colorsTexture!==null,instancing:ge,instancingColor:ge&&O.instanceColor!==null,instancingMorph:ge&&O.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:Me,envMap:W,envMapMode:W&&B.mapping,envMapCubeUVHeight:G,aoMap:ue,lightMap:ce,bumpMap:Ee,normalMap:me,displacementMap:Be,emissiveMap:A,normalMapObjectSpace:me&&x.normalMapType===s0,normalMapTangentSpace:me&&x.normalMapType===Ra,packedNormalMap:me&&x.normalMapType===Ra&&xv(x.normalMap.format),metalnessMap:je,roughnessMap:Oe,anisotropy:Xe,anisotropyMap:K,clearcoat:he,clearcoatMap:fe,clearcoatNormalMap:we,clearcoatRoughnessMap:Ce,dispersion:lt,iridescence:D,iridescenceMap:Q,iridescenceThicknessMap:pe,sheen:y,sheenColorMap:Ve,sheenRoughnessMap:Je,specularMap:Fe,specularColorMap:Ne,specularIntensityMap:dt,transmission:H,transmissionMap:yt,thicknessMap:wt,gradientMap:V,opaque:x.transparent===!1&&x.blending===Nr&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ae,alphaHash:Ge,combine:x.combine,mapUv:be&&m(x.map.channel),aoMapUv:ue&&m(x.aoMap.channel),lightMapUv:ce&&m(x.lightMap.channel),bumpMapUv:Ee&&m(x.bumpMap.channel),normalMapUv:me&&m(x.normalMap.channel),displacementMapUv:Be&&m(x.displacementMap.channel),emissiveMapUv:A&&m(x.emissiveMap.channel),metalnessMapUv:je&&m(x.metalnessMap.channel),roughnessMapUv:Oe&&m(x.roughnessMap.channel),anisotropyMapUv:K&&m(x.anisotropyMap.channel),clearcoatMapUv:fe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:we&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Je&&m(x.sheenRoughnessMap.channel),specularMapUv:Fe&&m(x.specularMap.channel),specularColorMapUv:Ne&&m(x.specularColorMap.channel),specularIntensityMapUv:dt&&m(x.specularIntensityMap.channel),transmissionMapUv:yt&&m(x.transmissionMap.channel),thicknessMapUv:wt&&m(x.thicknessMap.channel),alphaMapUv:Pe&&m(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(me||Xe),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(be||Pe),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:O.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:J,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&Dt.getTransfer(x.map.colorSpace)===qt,decodeVideoTextureEmissive:A&&x.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(x.emissiveMap.colorSpace)===qt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===an,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:De&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&x.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(x){const P=[];if(x.shaderID?P.push(x.shaderID):(P.push(x.customVertexShaderID),P.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)P.push(S),P.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(g(P,x),_(P,x),P.push(i.outputColorSpace)),P.push(x.customProgramCacheKey),P.join()}function g(x,P){x.push(P.precision),x.push(P.outputColorSpace),x.push(P.envMapMode),x.push(P.envMapCubeUVHeight),x.push(P.mapUv),x.push(P.alphaMapUv),x.push(P.lightMapUv),x.push(P.aoMapUv),x.push(P.bumpMapUv),x.push(P.normalMapUv),x.push(P.displacementMapUv),x.push(P.emissiveMapUv),x.push(P.metalnessMapUv),x.push(P.roughnessMapUv),x.push(P.anisotropyMapUv),x.push(P.clearcoatMapUv),x.push(P.clearcoatNormalMapUv),x.push(P.clearcoatRoughnessMapUv),x.push(P.iridescenceMapUv),x.push(P.iridescenceThicknessMapUv),x.push(P.sheenColorMapUv),x.push(P.sheenRoughnessMapUv),x.push(P.specularMapUv),x.push(P.specularColorMapUv),x.push(P.specularIntensityMapUv),x.push(P.transmissionMapUv),x.push(P.thicknessMapUv),x.push(P.combine),x.push(P.fogExp2),x.push(P.sizeAttenuation),x.push(P.morphTargetsCount),x.push(P.morphAttributeCount),x.push(P.numDirLights),x.push(P.numPointLights),x.push(P.numSpotLights),x.push(P.numSpotLightMaps),x.push(P.numHemiLights),x.push(P.numRectAreaLights),x.push(P.numDirLightShadows),x.push(P.numPointLightShadows),x.push(P.numSpotLightShadows),x.push(P.numSpotLightShadowsWithMaps),x.push(P.numLightProbes),x.push(P.shadowMapType),x.push(P.toneMapping),x.push(P.numClippingPlanes),x.push(P.numClipIntersection),x.push(P.depthPacking)}function _(x,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function M(x){const P=f[x.type];let S;if(P){const T=Ni[P];S=Om.clone(T.uniforms)}else S=x.uniforms;return S}function b(x,P){let S=u.get(P);return S!==void 0?++S.usedTimes:(S=new fv(i,P,x,s),l.push(S),u.set(P,S)),S}function L(x){if(--x.usedTimes===0){const P=l.indexOf(x);l[P]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function U(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:L,releaseShaderCache:w,programs:l,dispose:U}}function vv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,v,p,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=m,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=p,_.group=g),e++,_}function c(h,f,m,v,p,g){const _=o(h,f,m,v,p,g);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(h,f,m,v,p,g){const _=o(h,f,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||yv),n.length>1&&n.sort(f||qd),s.length>1&&s.sort(f||qd)}function d(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Mv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ut};break;case"SpotLight":t={position:new z,direction:new z,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Sv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wv=0;function Ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tv(i){const e=new bv,t=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const s=new z,r=new jt,a=new jt;function o(l){let u=0,d=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,_=0,M=0,b=0,L=0,w=0,U=0;l.sort(Ev);for(let P=0,S=l.length;P<S;P++){const T=l[P],O=T.color,F=T.intensity,R=T.distance;let C=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===nr?C=T.shadow.map.texture:C=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=O.r*F,d+=O.g*F,h+=O.b*F;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],F);U++}else if(T.isDirectionalLight){const N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const k=T.shadow,B=t.get(T);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=C,n.directionalShadowMatrix[f]=T.shadow.matrix,_++}n.directional[f]=N,f++}else if(T.isSpotLight){const N=e.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(O).multiplyScalar(F),N.distance=R,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[v]=N;const k=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,k.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[v]=k.matrix,T.castShadow){const B=t.get(T);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=C,b++}v++}else if(T.isRectAreaLight){const N=e.get(T);N.color.copy(O).multiplyScalar(F),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=N,p++}else if(T.isPointLight){const N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){const k=T.shadow,B=t.get(T);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=C,n.pointShadowMatrix[m]=T.shadow.matrix,M++}n.point[m]=N,m++}else if(T.isHemisphereLight){const N=e.get(T);N.skyColor.copy(T.color).multiplyScalar(F),N.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[g]=N,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==v||x.rectAreaLength!==p||x.hemiLength!==g||x.numDirectionalShadows!==_||x.numPointShadows!==M||x.numSpotShadows!==b||x.numSpotMaps!==L||x.numLightProbes!==U)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=U,x.directionalLength=f,x.pointLength=m,x.spotLength=v,x.rectAreaLength=p,x.hemiLength=g,x.numDirectionalShadows=_,x.numPointShadows=M,x.numSpotShadows=b,x.numSpotMaps=L,x.numLightProbes=U,n.version=wv++)}function c(l,u){let d=0,h=0,f=0,m=0,v=0;const p=u.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const M=l[g];if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Yd(i){const e=new Tv(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Av(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yd(i),e.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Pv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Iv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],$d=new jt,da=new z,zc=new z;function Lv(i,e,t){let n=new pu;const s=new Se,r=new Se,a=new dn,o=new Gm,c=new Hm,l={},u=t.maxTextureSize,d={[Ps]:Zn,[Zn]:Ps,[an]:an},h=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Cv,fragmentShader:Rv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ht;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $e(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(w,U,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Up&&(pt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ma);const P=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),O=i.state;O.setBlending(rs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=g!==this.type;F&&U.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(C=>C.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,C=w.length;R<C;R++){const N=w[R],k=N.shadow;if(k===void 0){pt("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ga){if(N.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zi(s.x,s.y,{format:nr,type:cs,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new kr(s.x,s.y,Si),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=ls,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}else N.isPointLight?(k.map=new wf(s.x),k.map.depthTexture=new im(s.x,Gi)):(k.map=new zi(s.x,s.y),k.map.depthTexture=new kr(s.x,s.y,Gi)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=ls,this.type===Ma?(k.map.depthTexture.compareFunction=G?lu:cu,k.map.depthTexture.minFilter=Ln,k.map.depthTexture.magFilter=Ln):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In);k.camera.updateProjectionMatrix()}const ie=k.map.isWebGLCubeRenderTarget?6:1;for(let le=0;le<ie;le++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,le),i.clear();else{le===0&&(i.setRenderTarget(k.map),i.clear());const ye=k.getViewport(le);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),O.viewport(a)}if(N.isPointLight){const ye=k.camera,J=k.matrix,_e=N.distance||ye.far;_e!==ye.far&&(ye.far=_e,ye.updateProjectionMatrix()),da.setFromMatrixPosition(N.matrixWorld),ye.position.copy(da),zc.copy(ye.position),zc.add(Pv[le]),ye.up.copy(Iv[le]),ye.lookAt(zc),ye.updateMatrixWorld(),J.makeTranslation(-da.x,-da.y,-da.z),$d.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),k._frustum.setFromProjectionMatrix($d,ye.coordinateSystem,ye.reversedDepth)}else k.updateMatrices(N);n=k.getFrustum(),b(U,x,k.camera,N,this.type)}k.isPointLightShadow!==!0&&this.type===ga&&_(k,x),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,S,T)};function _(w,U){const x=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zi(s.x,s.y,{format:nr,type:cs})),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(U,null,x,h,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(U,null,x,f,v,null)}function M(w,U,x,P){let S=null;const T=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)S=T;else if(S=x.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const O=S.uuid,F=U.uuid;let R=l[O];R===void 0&&(R={},l[O]=R);let C=R[F];C===void 0&&(C=S.clone(),R[F]=C,U.addEventListener("dispose",L)),S=C}if(S.visible=U.visible,S.wireframe=U.wireframe,P===ga?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:d[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,x.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=i.properties.get(S);O.light=x}return S}function b(w,U,x,P,S){if(w.visible===!1)return;if(w.layers.test(U.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ga)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const F=e.update(w),R=w.material;if(Array.isArray(R)){const C=F.groups;for(let N=0,k=C.length;N<k;N++){const B=C[N],G=R[B.materialIndex];if(G&&G.visible){const ie=M(w,G,P,S);w.onBeforeShadow(i,w,U,x,F,ie,B),i.renderBufferDirect(x,null,F,ie,w,B),w.onAfterShadow(i,w,U,x,F,ie,B)}}}else if(R.visible){const C=M(w,R,P,S);w.onBeforeShadow(i,w,U,x,F,C,null),i.renderBufferDirect(x,null,F,C,w,null),w.onAfterShadow(i,w,U,x,F,C,null)}}const O=w.children;for(let F=0,R=O.length;F<R;F++)b(O[F],U,x,P,S)}function L(w){w.target.removeEventListener("dispose",L);for(const x in l){const P=l[x],S=w.target.uuid;S in P&&(P[S].dispose(),delete P[S])}}}function Nv(i,e){function t(){let V=!1;const Pe=new dn;let ae=null;const Ge=new dn(0,0,0,0);return{setMask:function(De){ae!==De&&!V&&(i.colorMask(De,De,De,De),ae=De)},setLocked:function(De){V=De},setClear:function(De,xe,Ke,mt,Kt){Kt===!0&&(De*=mt,xe*=mt,Ke*=mt),Pe.set(De,xe,Ke,mt),Ge.equals(Pe)===!1&&(i.clearColor(De,xe,Ke,mt),Ge.copy(Pe))},reset:function(){V=!1,ae=null,Ge.set(-1,0,0,0)}}}function n(){let V=!1,Pe=!1,ae=null,Ge=null,De=null;return{setReversed:function(xe){if(Pe!==xe){const Ke=e.get("EXT_clip_control");xe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Pe=xe;const mt=De;De=null,this.setClear(mt)}},getReversed:function(){return Pe},setTest:function(xe){xe?se(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(xe){ae!==xe&&!V&&(i.depthMask(xe),ae=xe)},setFunc:function(xe){if(Pe&&(xe=p0[xe]),Ge!==xe){switch(xe){case Qc:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=xe}},setLocked:function(xe){V=xe},setClear:function(xe){De!==xe&&(De=xe,Pe&&(xe=1-xe),i.clearDepth(xe))},reset:function(){V=!1,ae=null,Ge=null,De=null,Pe=!1}}}function s(){let V=!1,Pe=null,ae=null,Ge=null,De=null,xe=null,Ke=null,mt=null,Kt=null;return{setTest:function(zt){V||(zt?se(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(zt){Pe!==zt&&!V&&(i.stencilMask(zt),Pe=zt)},setFunc:function(zt,oi,Kn){(ae!==zt||Ge!==oi||De!==Kn)&&(i.stencilFunc(zt,oi,Kn),ae=zt,Ge=oi,De=Kn)},setOp:function(zt,oi,Kn){(xe!==zt||Ke!==oi||mt!==Kn)&&(i.stencilOp(zt,oi,Kn),xe=zt,Ke=oi,mt=Kn)},setLocked:function(zt){V=zt},setClear:function(zt){Kt!==zt&&(i.clearStencil(zt),Kt=zt)},reset:function(){V=!1,Pe=null,ae=null,Ge=null,De=null,xe=null,Ke=null,mt=null,Kt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},h={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,b=null,L=null,w=null,U=null,x=new ut(0,0,0),P=0,S=!1,T=null,O=null,F=null,R=null,C=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=B>=2);let ie=null,le={};const ye=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),_e=new dn().fromArray(ye),ve=new dn().fromArray(J);function X(V,Pe,ae,Ge){const De=new Uint8Array(4),xe=i.createTexture();i.bindTexture(V,xe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ae;Ke++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Pe+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return xe}const te={};te[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Fr),Ee(!1),me(Vu),se(i.CULL_FACE),ue(rs);function se(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Re(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ge(V,Pe){return h[V]!==Pe?(i.bindFramebuffer(V,Pe),h[V]=Pe,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function re(V,Pe){let ae=m,Ge=!1;if(V){ae=f.get(Pe),ae===void 0&&(ae=[],f.set(Pe,ae));const De=V.textures;if(ae.length!==De.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ke=De.length;xe<Ke;xe++)ae[xe]=i.COLOR_ATTACHMENT0+xe;ae.length=De.length,Ge=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(ae)}function be(V){return v!==V?(i.useProgram(V),v=V,!0):!1}const Me={[Ys]:i.FUNC_ADD,[Op]:i.FUNC_SUBTRACT,[kp]:i.FUNC_REVERSE_SUBTRACT};Me[zp]=i.MIN,Me[Bp]=i.MAX;const W={[Vp]:i.ZERO,[Gp]:i.ONE,[Hp]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[qp]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Zp]:i.ONE_MINUS_DST_COLOR,[Xp]:i.ONE_MINUS_DST_ALPHA,[$p]:i.CONSTANT_COLOR,[Jp]:i.ONE_MINUS_CONSTANT_COLOR,[Kp]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(V,Pe,ae,Ge,De,xe,Ke,mt,Kt,zt){if(V===rs){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),V!==Fp){if(V!==g||zt!==S){if((_!==Ys||L!==Ys)&&(i.blendEquation(i.FUNC_ADD),_=Ys,L=Ys),zt)switch(V){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",V);break}else switch(V){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",V);break}M=null,b=null,w=null,U=null,x.set(0,0,0),P=0,g=V,S=zt}return}De=De||Pe,xe=xe||ae,Ke=Ke||Ge,(Pe!==_||De!==L)&&(i.blendEquationSeparate(Me[Pe],Me[De]),_=Pe,L=De),(ae!==M||Ge!==b||xe!==w||Ke!==U)&&(i.blendFuncSeparate(W[ae],W[Ge],W[xe],W[Ke]),M=ae,b=Ge,w=xe,U=Ke),(mt.equals(x)===!1||Kt!==P)&&(i.blendColor(mt.r,mt.g,mt.b,Kt),x.copy(mt),P=Kt),g=V,S=!1}function ce(V,Pe){V.side===an?Re(i.CULL_FACE):se(i.CULL_FACE);let ae=V.side===Zn;Pe&&(ae=!ae),Ee(ae),V.blending===Nr&&V.transparent===!1?ue(rs):ue(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Ge=V.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),A(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function me(V){V!==Np?(se(i.CULL_FACE),V!==O&&(V===Vu?i.cullFace(i.BACK):V===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),O=V}function Be(V){V!==F&&(k&&i.lineWidth(V),F=V)}function A(V,Pe,ae){V?(se(i.POLYGON_OFFSET_FILL),(R!==Pe||C!==ae)&&(R=Pe,C=ae,a.getReversed()&&(Pe=-Pe),i.polygonOffset(Pe,ae))):Re(i.POLYGON_OFFSET_FILL)}function je(V){V?se(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Oe(V){V===void 0&&(V=i.TEXTURE0+N-1),ie!==V&&(i.activeTexture(V),ie=V)}function Xe(V,Pe,ae){ae===void 0&&(ie===null?ae=i.TEXTURE0+N-1:ae=ie);let Ge=le[ae];Ge===void 0&&(Ge={type:void 0,texture:void 0},le[ae]=Ge),(Ge.type!==V||Ge.texture!==Pe)&&(ie!==ae&&(i.activeTexture(ae),ie=ae),i.bindTexture(V,Pe||te[V]),Ge.type=V,Ge.texture=Pe)}function he(){const V=le[ie];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(V){Nt("WebGLState:",V)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(V){Nt("WebGLState:",V)}}function y(){try{i.texSubImage2D(...arguments)}catch(V){Nt("WebGLState:",V)}}function H(){try{i.texSubImage3D(...arguments)}catch(V){Nt("WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Nt("WebGLState:",V)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Nt("WebGLState:",V)}}function we(){try{i.texStorage2D(...arguments)}catch(V){Nt("WebGLState:",V)}}function Ce(){try{i.texStorage3D(...arguments)}catch(V){Nt("WebGLState:",V)}}function Q(){try{i.texImage2D(...arguments)}catch(V){Nt("WebGLState:",V)}}function pe(){try{i.texImage3D(...arguments)}catch(V){Nt("WebGLState:",V)}}function Ve(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function Je(V,Pe){d[V]!==Pe&&(i.pixelStorei(V,Pe),d[V]=Pe)}function Fe(V){_e.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function Ne(V){ve.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ve.copy(V))}function dt(V,Pe){let ae=l.get(Pe);ae===void 0&&(ae=new WeakMap,l.set(Pe,ae));let Ge=ae.get(V);Ge===void 0&&(Ge=i.getUniformBlockIndex(Pe,V.name),ae.set(V,Ge))}function yt(V,Pe){const Ge=l.get(Pe).get(V);c.get(Pe)!==Ge&&(i.uniformBlockBinding(Pe,Ge,V.__bindingPointIndex),c.set(Pe,Ge))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,le={},h={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,b=null,L=null,w=null,U=null,x=new ut(0,0,0),P=0,S=!1,T=null,O=null,F=null,R=null,C=null,_e.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Re,bindFramebuffer:ge,drawBuffers:re,useProgram:be,setBlending:ue,setMaterial:ce,setFlipSided:Ee,setCullFace:me,setLineWidth:Be,setPolygonOffset:A,setScissorTest:je,activeTexture:Oe,bindTexture:Xe,unbindTexture:he,compressedTexImage2D:lt,compressedTexImage3D:D,texImage2D:Q,texImage3D:pe,pixelStorei:Je,getParameter:Ve,updateUBOMapping:dt,uniformBlockBinding:yt,texStorage2D:we,texStorage3D:Ce,texSubImage2D:y,texSubImage3D:H,compressedTexSubImage2D:K,compressedTexSubImage3D:fe,scissor:Fe,viewport:Ne,reset:wt}}function Dv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,y){return m?new OffscreenCanvas(D,y):Oo("canvas")}function p(D,y,H){let K=1;const fe=lt(D);if((fe.width>H||fe.height>H)&&(K=H/Math.max(fe.width,fe.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const we=Math.floor(K*fe.width),Ce=Math.floor(K*fe.height);h===void 0&&(h=v(we,Ce));const Q=y?v(we,Ce):h;return Q.width=we,Q.height=Ce,Q.getContext("2d").drawImage(D,0,0,we,Ce),pt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+we+"x"+Ce+")."),Q}else return"data"in D&&pt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),D;return D}function g(D){return D.generateMipmaps}function _(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,y,H,K,fe,we=!1){if(D!==null){if(i[D]!==void 0)return i[D];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ce;K&&(Ce=e.get("EXT_texture_norm16"),Ce||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&Ce&&(Q=Ce.R16_EXT),H===i.SHORT&&Ce&&(Q=Ce.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&Ce&&(Q=Ce.RG16_EXT),H===i.SHORT&&Ce&&(Q=Ce.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&Ce&&(Q=Ce.RGB16_EXT),H===i.SHORT&&Ce&&(Q=Ce.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){const pe=we?Fo:Dt.getTransfer(fe);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=pe===qt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Ce&&(Q=Ce.RGBA16_EXT),H===i.SHORT&&Ce&&(Q=Ce.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function L(D,y){let H;return D?y===null||y===Gi||y===Ca?H=i.DEPTH24_STENCIL8:y===Si?H=i.DEPTH32F_STENCIL8:y===Aa&&(H=i.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gi||y===Ca?H=i.DEPTH_COMPONENT24:y===Si?H=i.DEPTH_COMPONENT32F:y===Aa&&(H=i.DEPTH_COMPONENT16),H}function w(D,y){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==Ln?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function U(D){const y=D.target;y.removeEventListener("dispose",U),P(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function x(D){const y=D.target;y.removeEventListener("dispose",x),T(y)}function P(D){const y=n.get(D);if(y.__webglInit===void 0)return;const H=D.source,K=f.get(H);if(K){const fe=K[y.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(D),Object.keys(K).length===0&&f.delete(H)}n.remove(D)}function S(D){const y=n.get(D);i.deleteTexture(y.__webglTexture);const H=D.source,K=f.get(H);delete K[y.__cacheKey],a.memory.textures--}function T(D){const y=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let fe=0;fe<y.__webglFramebuffer[K].length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[K][fe]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=D.textures;for(let K=0,fe=H.length;K<fe;K++){const we=n.get(H[K]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(D)}let O=0;function F(){O=0}function R(){return O}function C(D){O=D}function N(){const D=O;return D>=s.maxTextures&&pt("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function k(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function B(D,y){const H=n.get(D);if(D.isVideoTexture&&Xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){const K=D.image;if(K===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(H,D,y);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function G(D,y){const H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Re(H,D,y);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function ie(D,y){const H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Re(H,D,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function le(D,y){const H=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&H.__version!==D.version){ge(H,D,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const ye={[Is]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},J={[In]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},_e={[r0]:i.NEVER,[u0]:i.ALWAYS,[a0]:i.LESS,[cu]:i.LEQUAL,[o0]:i.EQUAL,[lu]:i.GEQUAL,[c0]:i.GREATER,[l0]:i.NOTEQUAL};function ve(D,y){if(y.type===Si&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ln||y.magFilter===ac||y.magFilter===ja||y.magFilter===Ts||y.minFilter===Ln||y.minFilter===ac||y.minFilter===ja||y.minFilter===Ts)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ye[y.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ye[y.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ye[y.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,J[y.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,J[y.minFilter]),y.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===In||y.minFilter!==ja&&y.minFilter!==Ts||y.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function X(D,y){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",U));const K=y.source;let fe=f.get(K);fe===void 0&&(fe={},f.set(K,fe));const we=k(y);if(we!==D.__cacheKey){fe[we]===void 0&&(fe[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),fe[we].usedTimes++;const Ce=fe[D.__cacheKey];Ce!==void 0&&(fe[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(y)),D.__cacheKey=we,D.__webglTexture=fe[we].texture}return H}function te(D,y,H){return Math.floor(Math.floor(D/H)/y)}function se(D,y,H,K){const we=D.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,K,y.data);else{we.sort((Je,Fe)=>Je.start-Fe.start);let Ce=0;for(let Je=1;Je<we.length;Je++){const Fe=we[Ce],Ne=we[Je],dt=Fe.start+Fe.count,yt=te(Ne.start,y.width,4),wt=te(Fe.start,y.width,4);Ne.start<=dt+1&&yt===wt&&te(Ne.start+Ne.count-1,y.width,4)===yt?Fe.count=Math.max(Fe.count,Ne.start+Ne.count-Fe.start):(++Ce,we[Ce]=Ne)}we.length=Ce+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Je=0,Fe=we.length;Je<Fe;Je++){const Ne=we[Je],dt=Math.floor(Ne.start/4),yt=Math.ceil(Ne.count/4),wt=dt%y.width,V=Math.floor(dt/y.width),Pe=yt,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,wt,V,Pe,ae,H,K,y.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function Re(D,y,H){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const fe=X(D,y),we=y.source;t.bindTexture(K,D.__webglTexture,i.TEXTURE0+H);const Ce=n.get(we);if(we.version!==Ce.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=Dt.getPrimaries(Dt.workingColorSpace),Ge=y.colorSpace===Es?null:Dt.getPrimaries(y.colorSpace),De=y.colorSpace===Es||ae===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let pe=p(y.image,!1,s.maxTextureSize);pe=he(y,pe);const Ve=r.convert(y.format,y.colorSpace),Je=r.convert(y.type);let Fe=b(y.internalFormat,Ve,Je,y.normalized,y.colorSpace,y.isVideoTexture);ve(K,y);let Ne;const dt=y.mipmaps,yt=y.isVideoTexture!==!0,wt=Ce.__version===void 0||fe===!0,V=we.dataReady,Pe=w(y,pe);if(y.isDepthTexture)Fe=L(y.format===Js,y.type),wt&&(yt?t.texStorage2D(i.TEXTURE_2D,1,Fe,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Ve,Je,null));else if(y.isDataTexture)if(dt.length>0){yt&&wt&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,dt[0].width,dt[0].height);for(let ae=0,Ge=dt.length;ae<Ge;ae++)Ne=dt[ae],yt?V&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Ve,Je,Ne.data):t.texImage2D(i.TEXTURE_2D,ae,Fe,Ne.width,Ne.height,0,Ve,Je,Ne.data);y.generateMipmaps=!1}else yt?(wt&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,pe.width,pe.height),V&&se(y,pe,Ve,Je)):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Ve,Je,pe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){yt&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Fe,dt[0].width,dt[0].height,pe.depth);for(let ae=0,Ge=dt.length;ae<Ge;ae++)if(Ne=dt[ae],y.format!==wi)if(Ve!==null)if(yt){if(V)if(y.layerUpdates.size>0){const De=Ad(Ne.width,Ne.height,y.format,y.type);for(const xe of y.layerUpdates){const Ke=Ne.data.subarray(xe*De/Ne.data.BYTES_PER_ELEMENT,(xe+1)*De/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,xe,Ne.width,Ne.height,1,Ve,Ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ne.width,Ne.height,pe.depth,Ve,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Fe,Ne.width,Ne.height,pe.depth,0,Ne.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ne.width,Ne.height,pe.depth,Ve,Je,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Fe,Ne.width,Ne.height,pe.depth,0,Ve,Je,Ne.data)}else{yt&&wt&&t.texStorage2D(i.TEXTURE_2D,Pe,Fe,dt[0].width,dt[0].height);for(let ae=0,Ge=dt.length;ae<Ge;ae++)Ne=dt[ae],y.format!==wi?Ve!==null?yt?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Ve,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Fe,Ne.width,Ne.height,0,Ne.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?V&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ne.width,Ne.height,Ve,Je,Ne.data):t.texImage2D(i.TEXTURE_2D,ae,Fe,Ne.width,Ne.height,0,Ve,Je,Ne.data)}else if(y.isDataArrayTexture)if(yt){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Fe,pe.width,pe.height,pe.depth),V)if(y.layerUpdates.size>0){const ae=Ad(pe.width,pe.height,y.format,y.type);for(const Ge of y.layerUpdates){const De=pe.data.subarray(Ge*ae/pe.data.BYTES_PER_ELEMENT,(Ge+1)*ae/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,pe.width,pe.height,1,Ve,Je,De)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ve,Je,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,pe.width,pe.height,pe.depth,0,Ve,Je,pe.data);else if(y.isData3DTexture)yt?(wt&&t.texStorage3D(i.TEXTURE_3D,Pe,Fe,pe.width,pe.height,pe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ve,Je,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,pe.width,pe.height,pe.depth,0,Ve,Je,pe.data);else if(y.isFramebufferTexture){if(wt)if(yt)t.texStorage2D(i.TEXTURE_2D,Pe,Fe,pe.width,pe.height);else{let ae=pe.width,Ge=pe.height;for(let De=0;De<Pe;De++)t.texImage2D(i.TEXTURE_2D,De,Fe,ae,Ge,0,Ve,Je,null),ae>>=1,Ge>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),pe.parentNode!==ae){ae.appendChild(pe),d.add(y),ae.onpaint=mt=>{const Kt=mt.changedElements;for(const zt of d)Kt.includes(zt.image)&&(zt.needsUpdate=!0)},ae.requestPaint();return}const Ge=0,De=i.RGBA,xe=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Ge,De,xe,Ke,pe),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(yt&&wt){const ae=lt(dt[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Fe,ae.width,ae.height)}for(let ae=0,Ge=dt.length;ae<Ge;ae++)Ne=dt[ae],yt?V&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ve,Je,Ne):t.texImage2D(i.TEXTURE_2D,ae,Fe,Ve,Je,Ne);y.generateMipmaps=!1}else if(yt){if(wt){const ae=lt(pe);t.texStorage2D(i.TEXTURE_2D,Pe,Fe,ae.width,ae.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,Je,pe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ve,Je,pe);g(y)&&_(K),Ce.__version=we.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function ge(D,y,H){if(y.image.length!==6)return;const K=X(D,y),fe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);const we=n.get(fe);if(fe.version!==we.__version||K===!0){t.activeTexture(i.TEXTURE0+H);const Ce=Dt.getPrimaries(Dt.workingColorSpace),Q=y.colorSpace===Es?null:Dt.getPrimaries(y.colorSpace),pe=y.colorSpace===Es||Ce===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,Je=y.image[0]&&y.image[0].isDataTexture,Fe=[];for(let xe=0;xe<6;xe++)!Ve&&!Je?Fe[xe]=p(y.image[xe],!0,s.maxCubemapSize):Fe[xe]=Je?y.image[xe].image:y.image[xe],Fe[xe]=he(y,Fe[xe]);const Ne=Fe[0],dt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),wt=b(y.internalFormat,dt,yt,y.normalized,y.colorSpace),V=y.isVideoTexture!==!0,Pe=we.__version===void 0||K===!0,ae=fe.dataReady;let Ge=w(y,Ne);ve(i.TEXTURE_CUBE_MAP,y);let De;if(Ve){V&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,wt,Ne.width,Ne.height);for(let xe=0;xe<6;xe++){De=Fe[xe].mipmaps;for(let Ke=0;Ke<De.length;Ke++){const mt=De[Ke];y.format!==wi?dt!==null?V?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,mt.width,mt.height,dt,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,wt,mt.width,mt.height,0,mt.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,mt.width,mt.height,dt,yt,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,wt,mt.width,mt.height,0,dt,yt,mt.data)}}}else{if(De=y.mipmaps,V&&Pe){De.length>0&&Ge++;const xe=lt(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,wt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Je){V?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Fe[xe].width,Fe[xe].height,dt,yt,Fe[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,wt,Fe[xe].width,Fe[xe].height,0,dt,yt,Fe[xe].data);for(let Ke=0;Ke<De.length;Ke++){const Kt=De[Ke].image[xe].image;V?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,Kt.width,Kt.height,dt,yt,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,wt,Kt.width,Kt.height,0,dt,yt,Kt.data)}}else{V?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,dt,yt,Fe[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,wt,dt,yt,Fe[xe]);for(let Ke=0;Ke<De.length;Ke++){const mt=De[Ke];V?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,dt,yt,mt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,wt,dt,yt,mt.image[xe])}}}g(y)&&_(i.TEXTURE_CUBE_MAP),we.__version=fe.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function re(D,y,H,K,fe,we){const Ce=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),pe=b(H.internalFormat,Ce,Q,H.normalized,H.colorSpace),Ve=n.get(y),Je=n.get(H);if(Je.__renderTarget=y,!Ve.__hasExternalTextures){const Fe=Math.max(1,y.width>>we),Ne=Math.max(1,y.height>>we);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,we,pe,Fe,Ne,y.depth,0,Ce,Q,null):t.texImage2D(fe,we,pe,Fe,Ne,0,Ce,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,fe,Je.__webglTexture,0,je(y)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,fe,Je.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(D,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),y.depthBuffer){const K=y.depthTexture,fe=K&&K.isDepthTexture?K.type:null,we=L(y.stencilBuffer,fe),Ce=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(y),we,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(y),we,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,we,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,D)}else{const K=y.textures;for(let fe=0;fe<K.length;fe++){const we=K[fe],Ce=r.convert(we.format,we.colorSpace),Q=r.convert(we.type),pe=b(we.internalFormat,Ce,Q,we.normalized,we.colorSpace);Oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(y),pe,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(y),pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(D,y,H){const K=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=n.get(y.depthTexture);if(fe.__renderTarget=y,(!fe.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,y.depthTexture.addEventListener("dispose",U)),fe.__webglTexture===void 0){fe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ve(i.TEXTURE_CUBE_MAP,y.depthTexture);const Ve=r.convert(y.depthTexture.format),Je=r.convert(y.depthTexture.type);let Fe;y.depthTexture.format===ls?Fe=i.DEPTH_COMPONENT24:y.depthTexture.format===Js&&(Fe=i.DEPTH24_STENCIL8);for(let Ne=0;Ne<6;Ne++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Fe,y.width,y.height,0,Ve,Je,null)}}else B(y.depthTexture,0);const we=fe.__webglTexture,Ce=je(y),Q=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pe=y.depthTexture.format===Js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ls)Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,we,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,we,0);else if(y.depthTexture.format===Js)Oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,we,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,we,0);else throw new Error("Unknown depthTexture format")}function W(D){const y=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const fe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",fe)};K.addEventListener("dispose",fe),y.__depthDisposeCallback=fe}y.__boundDepthTexture=K}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let K=0;K<6;K++)Me(y.__webglFramebuffer[K],D,K);else{const K=D.texture.mipmaps;K&&K.length>0?Me(y.__webglFramebuffer[0],D,0):Me(y.__webglFramebuffer,D,0)}else if(H){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),be(y.__webglDepthbuffer[K],D,!1);else{const fe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,we)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),be(y.__webglDepthbuffer,D,!1);else{const fe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,we)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,y,H){const K=n.get(D);y!==void 0&&re(K.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&W(D)}function ce(D){const y=D.texture,H=n.get(D),K=n.get(y);D.addEventListener("dispose",x);const fe=D.textures,we=D.isWebGLCubeRenderTarget===!0,Ce=fe.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),we){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let pe=0;pe<y.mipmaps.length;pe++)H.__webglFramebuffer[Q][pe]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Q=0,pe=fe.length;Q<pe;Q++){const Ve=n.get(fe[Q]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Oe(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<fe.length;Q++){const pe=fe[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const Ve=r.convert(pe.format,pe.colorSpace),Je=r.convert(pe.type),Fe=b(pe.internalFormat,Ve,Je,pe.normalized,pe.colorSpace,D.isXRRenderTarget===!0),Ne=je(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Fe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),be(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ve(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)re(H.__webglFramebuffer[Q][pe],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe);else re(H.__webglFramebuffer[Q],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(y)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Q=0,pe=fe.length;Q<pe;Q++){const Ve=fe[Q],Je=n.get(Ve);let Fe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Fe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,Je.__webglTexture),ve(Fe,Ve),re(H.__webglFramebuffer,D,Ve,i.COLOR_ATTACHMENT0+Q,Fe,0),g(Ve)&&_(Fe)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,K.__webglTexture),ve(Q,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)re(H.__webglFramebuffer[pe],D,y,i.COLOR_ATTACHMENT0,Q,pe);else re(H.__webglFramebuffer,D,y,i.COLOR_ATTACHMENT0,Q,0);g(y)&&_(Q),t.unbindTexture()}D.depthBuffer&&W(D)}function Ee(D){const y=D.textures;for(let H=0,K=y.length;H<K;H++){const fe=y[H];if(g(fe)){const we=M(D),Ce=n.get(fe).__webglTexture;t.bindTexture(we,Ce),_(we),t.unbindTexture()}}}const me=[],Be=[];function A(D){if(D.samples>0){if(Oe(D)===!1){const y=D.textures,H=D.width,K=D.height;let fe=i.COLOR_BUFFER_BIT;const we=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(D),Q=y.length>1;if(Q)for(let Ve=0;Ve<y.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const pe=D.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ve=0;Ve<y.length;Ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ve]);const Je=n.get(y[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,fe,i.NEAREST),c===!0&&(me.length=0,Be.length=0,me.push(i.COLOR_ATTACHMENT0+Ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(me.push(we),Be.push(we),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Ve=0;Ve<y.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ve]);const Je=n.get(y[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function je(D){return Math.min(s.maxSamples,D.samples)}function Oe(D){const y=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xe(D){const y=a.render.frame;u.get(D)!==y&&(u.set(D,y),D.update())}function he(D,y){const H=D.colorSpace,K=D.format,fe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Uo&&H!==Es&&(Dt.getTransfer(H)===qt?(K!==wi||fe!==ii)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",H)),y}function lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.getTextureUnits=R,this.setTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=ie,this.setTextureCube=le,this.rebindTextures=ue,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=A,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Uv(i,e){function t(n,s=Es){let r;const a=Dt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===nu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===iu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Aa)return i.UNSIGNED_SHORT;if(n===tu)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===cs)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===$h)return i.RGB;if(n===wi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===su)return i.RED;if(n===ru)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===au)return i.RG_INTEGER;if(n===ou)return i.RGBA_INTEGER;if(n===wo||n===Eo||n===To||n===Ao)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===cl||n===ll||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===hl||n===fl||n===pl||n===ml||n===No||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===hl)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===No)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Do||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ca?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends rr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new kv,g={},_=t.getContextAttributes();let M=null,b=null;const L=[],w=[],U=new Se;let x=null;const P=new hi;P.viewport=new dn;const S=new hi;S.viewport=new dn;const T=[P,S],O=new Ym;let F=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=L[X];return te===void 0&&(te=new hc,L[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=L[X];return te===void 0&&(te=new hc,L[X]=te),te.getGripSpace()},this.getHand=function(X){let te=L[X];return te===void 0&&(te=new hc,L[X]=te),te.getHandSpace()};function C(X){const te=w.indexOf(X.inputSource);if(te===-1)return;const se=L[te];se!==void 0&&(se.update(X.inputSource,X.frame,l||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let X=0;X<L.length;X++){const te=w[X];te!==null&&(w[X]=null,L[X].disconnect(te))}F=null,R=null,p.reset();for(const X in g)delete g[X];e.setRenderTarget(M),f=null,h=null,d=null,s=null,b=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(U),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Re=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?Js:ls,Re=_.stencil?Ca:Gi);const re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new zi(h.textureWidth,h.textureHeight,{format:wi,type:ii,depthTexture:new kr(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zi(f.framebufferWidth,f.framebufferHeight,{format:wi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(X){for(let te=0;te<X.removed.length;te++){const se=X.removed[te],Re=w.indexOf(se);Re>=0&&(w[Re]=null,L[Re].disconnect(se))}for(let te=0;te<X.added.length;te++){const se=X.added[te];let Re=w.indexOf(se);if(Re===-1){for(let re=0;re<L.length;re++)if(re>=w.length){w.push(se),Re=re;break}else if(w[re]===null){w[re]=se,Re=re;break}if(Re===-1)break}const ge=L[Re];ge&&ge.connect(se)}}const B=new z,G=new z;function ie(X,te,se){B.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(se.matrixWorld);const Re=B.distanceTo(G),ge=te.projectionMatrix.elements,re=se.projectionMatrix.elements,be=ge[14]/(ge[10]-1),Me=ge[14]/(ge[10]+1),W=(ge[9]+1)/ge[5],ue=(ge[9]-1)/ge[5],ce=(ge[8]-1)/ge[0],Ee=(re[8]+1)/re[0],me=be*ce,Be=be*Ee,A=Re/(-ce+Ee),je=A*-ce;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(je),X.translateZ(A),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ge[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Oe=be+A,Xe=Me+A,he=me-je,lt=Be+(Re-je),D=W*Me/Xe*Oe,y=ue*Me/Xe*Oe;X.projectionMatrix.makePerspective(he,lt,D,y,Oe,Xe),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function le(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,se=X.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(se=p.depthFar)),O.near=S.near=P.near=te,O.far=S.far=P.far=se,(F!==O.near||R!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,R=O.far),O.layers.mask=X.layers.mask|6,P.layers.mask=O.layers.mask&-5,S.layers.mask=O.layers.mask&-3;const Re=X.parent,ge=O.cameras;le(O,Re);for(let re=0;re<ge.length;re++)le(ge[re],Re);ge.length===2?ie(O,P,S):O.projectionMatrix.copy(P.projectionMatrix),ye(X,O,Re)};function ye(X,te,se){se===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ia*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(X){return g[X]};let J=null;function _e(X,te){if(u=te.getViewerPose(l||a),m=te,u!==null){const se=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Re=!1;se.length!==O.cameras.length&&(O.cameras.length=0,Re=!0);for(let Me=0;Me<se.length;Me++){const W=se[Me];let ue=null;if(f!==null)ue=f.getViewport(W);else{const Ee=d.getViewSubImage(h,W);ue=Ee.viewport,Me===0&&(e.setRenderTargetTextures(b,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(b))}let ce=T[Me];ce===void 0&&(ce=new hi,ce.layers.enable(Me),ce.viewport=new dn,T[Me]=ce),ce.matrix.fromArray(W.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(W.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ue.x,ue.y,ue.width,ue.height),Me===0&&(O.matrix.copy(ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Re===!0&&O.cameras.push(ce)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Me=d.getDepthInformation(se[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<se.length;Me++){const W=se[Me].camera;if(W){let ue=g[W];ue||(ue=new lf,g[W]=ue);const ce=d.getCameraImage(W);ue.sourceTexture=ce}}}}for(let se=0;se<L.length;se++){const Re=w[se],ge=L[se];Re!==null&&ge!==void 0&&ge.update(Re,te,l||a)}J&&J(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const ve=new bf;ve.setAnimationLoop(_e),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}const Bv=new jt,Rf=new Mt;Rf.set(-1,0,0,0,1,0,0,0,1);function Vv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,vf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,b=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const b=M.program;n.uniformBlockBinding(_,b)}function l(_,M){let b=s[_.id];b===void 0&&(m(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",p));const L=M.program;n.updateUBOMapping(_,L);const w=e.render.frame;r[_.id]!==w&&(h(_),r[_.id]=w)}function u(_){const M=d();_.__bindingPointIndex=M;const b=i.createBuffer(),L=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const M=s[_.id],b=_.uniforms,L=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,U=b.length;w<U;w++){const x=Array.isArray(b[w])?b[w]:[b[w]];for(let P=0,S=x.length;P<S;P++){const T=x[P];if(f(T,w,P,L)===!0){const O=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let R=0;for(let C=0;C<F.length;C++){const N=F[C],k=v(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+R,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):ArrayBuffer.isView(N)?T.__data.set(new N.constructor(N.buffer,N.byteOffset,T.__data.length)):(N.toArray(T.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,b,L){const w=_.value,U=M+"_"+b;if(L[U]===void 0)return typeof w=="number"||typeof w=="boolean"?L[U]=w:ArrayBuffer.isView(w)?L[U]=w.slice():L[U]=w.clone(),!0;{const x=L[U];if(typeof w=="number"||typeof w=="boolean"){if(x!==w)return L[U]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(x.equals(w)===!1)return x.copy(w),!0}}return!1}function m(_){const M=_.uniforms;let b=0;const L=16;for(let U=0,x=M.length;U<x;U++){const P=Array.isArray(M[U])?M[U]:[M[U]];for(let S=0,T=P.length;S<T;S++){const O=P[S],F=Array.isArray(O.value)?O.value:[O.value];for(let R=0,C=F.length;R<C;R++){const N=F[R],k=v(N),B=b%L,G=B%k.boundary,ie=B+G;b+=G,ie!==0&&L-ie<k.storage&&(b+=L-ie),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=k.storage}}}const w=b%L;return w>0&&(b+=L-w),_.__size=b,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){const M=_.target;M.removeEventListener("dispose",p);const b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}const Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function Wv(){return Pi===null&&(Pi=new fu(Hv,16,16,nr,cs),Pi.name="DFG_LUT",Pi.minFilter=Ln,Pi.magFilter=Ln,Pi.wrapS=ns,Pi.wrapT=ns,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class jv{constructor(e={}){const{canvas:t=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,p=new Set([ou,au,ru]),g=new Set([ii,Gi,Aa,Ca,nu,iu]),_=new Uint32Array(4),M=new Int32Array(4),b=new z;let L=null,w=null;const U=[],x=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let T=!1,O=null;this._outputColorSpace=Pn;let F=0,R=0,C=null,N=-1,k=null;const B=new dn,G=new dn;let ie=null;const le=new ut(0);let ye=0,J=t.width,_e=t.height,ve=1,X=null,te=null;const se=new dn(0,0,J,_e),Re=new dn(0,0,J,_e);let ge=!1;const re=new pu;let be=!1,Me=!1;const W=new jt,ue=new z,ce=new dn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Be(){return C===null?ve:1}let A=n;function je(I,j){return t.getContext(I,j)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ql}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",mt,!1),A===null){const j="webgl2";if(A=je(j,I),A===null)throw je(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw Nt("WebGLRenderer: "+I.message),I}let Oe,Xe,he,lt,D,y,H,K,fe,we,Ce,Q,pe,Ve,Je,Fe,Ne,dt,yt,wt,V,Pe,ae;function Ge(){Oe=new W1(A),Oe.init(),V=new Uv(A,Oe),Xe=new F1(A,Oe,e,V),he=new Nv(A,Oe),Xe.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),lt=new q1(A),D=new vv,y=new Dv(A,Oe,he,D,Xe,V,lt),H=new H1(S),K=new Jm(A),Pe=new D1(A,K),fe=new j1(A,K,lt,Pe),we=new Y1(A,fe,K,Pe,lt),dt=new Z1(A,Xe,y),Je=new O1(D),Ce=new _v(S,H,Oe,Xe,Pe,Je),Q=new Vv(S,D),pe=new Mv,Ve=new Av(Oe),Ne=new N1(S,H,he,we,m,c),Fe=new Lv(S,we,Xe),ae=new Gv(A,lt,Xe,he),yt=new U1(A,Oe,lt),wt=new X1(A,Oe,lt),lt.programs=Ce.programs,S.capabilities=Xe,S.extensions=Oe,S.properties=D,S.renderLists=pe,S.shadowMap=Fe,S.state=he,S.info=lt}Ge(),v!==ii&&(P=new J1(v,t.width,t.height,s,r));const De=new zv(S,A);this.xr=De,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const I=Oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(I){I!==void 0&&(ve=I,this.setSize(J,_e,!1))},this.getSize=function(I){return I.set(J,_e)},this.setSize=function(I,j,$=!0){if(De.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=I,_e=j,t.width=Math.floor(I*ve),t.height=Math.floor(j*ve),$===!0&&(t.style.width=I+"px",t.style.height=j+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(J*ve,_e*ve).floor()},this.setDrawingBufferSize=function(I,j,$){J=I,_e=j,ve=$,t.width=Math.floor(I*$),t.height=Math.floor(j*$),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(v===ii){Nt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){pt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(se)},this.setViewport=function(I,j,$,Z){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,j,$,Z),he.viewport(B.copy(se).multiplyScalar(ve).round())},this.getScissor=function(I){return I.copy(Re)},this.setScissor=function(I,j,$,Z){I.isVector4?Re.set(I.x,I.y,I.z,I.w):Re.set(I,j,$,Z),he.scissor(G.copy(Re).multiplyScalar(ve).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){he.setScissorTest(ge=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){te=I},this.getClearColor=function(I){return I.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,$=!0){let Z=0;if(I){let Y=!1;if(C!==null){const ke=C.texture.format;Y=p.has(ke)}if(Y){const ke=C.texture.type,Ue=g.has(ke),ze=Ne.getClearColor(),Qe=Ne.getClearAlpha(),nt=ze.r,gt=ze.g,Et=ze.b;Ue?(_[0]=nt,_[1]=gt,_[2]=Et,_[3]=Qe,A.clearBufferuiv(A.COLOR,0,_)):(M[0]=nt,M[1]=gt,M[2]=Et,M[3]=Qe,A.clearBufferiv(A.COLOR,0,M))}else Z|=A.COLOR_BUFFER_BIT}j&&(Z|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&A.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",mt,!1),Ne.dispose(),pe.dispose(),Ve.dispose(),D.dispose(),H.dispose(),we.dispose(),Pe.dispose(),ae.dispose(),Ce.dispose(),De.dispose(),De.removeEventListener("sessionstart",ji),De.removeEventListener("sessionend",fs),Gn.stop()};function xe(I){I.preventDefault(),ko("WebGLRenderer: Context Lost."),T=!0}function Ke(){ko("WebGLRenderer: Context Restored."),T=!1;const I=lt.autoReset,j=Fe.enabled,$=Fe.autoUpdate,Z=Fe.needsUpdate,Y=Fe.type;Ge(),lt.autoReset=I,Fe.enabled=j,Fe.autoUpdate=$,Fe.needsUpdate=Z,Fe.type=Y}function mt(I){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Kt(I){const j=I.target;j.removeEventListener("dispose",Kt),zt(j)}function zt(I){oi(I),D.remove(I)}function oi(I){const j=D.get(I).programs;j!==void 0&&(j.forEach(function($){Ce.releaseProgram($)}),I.isShaderMaterial&&Ce.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,$,Z,Y,ke){j===null&&(j=Ee);const Ue=Y.isMesh&&Y.matrixWorld.determinant()<0,ze=ms(I,j,$,Z,Y);he.setMaterial(Z,Ue);let Qe=$.index,nt=1;if(Z.wireframe===!0){if(Qe=fe.getWireframeAttribute($),Qe===void 0)return;nt=2}const gt=$.drawRange,Et=$.attributes.position;let at=gt.start*nt,Ft=(gt.start+gt.count)*nt;ke!==null&&(at=Math.max(at,ke.start*nt),Ft=Math.min(Ft,(ke.start+ke.count)*nt)),Qe!==null?(at=Math.max(at,0),Ft=Math.min(Ft,Qe.count)):Et!=null&&(at=Math.max(at,0),Ft=Math.min(Ft,Et.count));const Qt=Ft-at;if(Qt<0||Qt===1/0)return;Pe.setup(Y,Z,ze,$,Qe);let Te,Bt=yt;if(Qe!==null&&(Te=K.get(Qe),Bt=wt,Bt.setIndex(Te)),Y.isMesh)Z.wireframe===!0?(he.setLineWidth(Z.wireframeLinewidth*Be()),Bt.setMode(A.LINES)):Bt.setMode(A.TRIANGLES);else if(Y.isLine){let Sn=Z.linewidth;Sn===void 0&&(Sn=1),he.setLineWidth(Sn*Be()),Y.isLineSegments?Bt.setMode(A.LINES):Y.isLineLoop?Bt.setMode(A.LINE_LOOP):Bt.setMode(A.LINE_STRIP)}else Y.isPoints?Bt.setMode(A.POINTS):Y.isSprite&&Bt.setMode(A.TRIANGLES);if(Y.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Sn=Y._multiDrawStarts,Ye=Y._multiDrawCounts,Cn=Y._multiDrawCount,Pt=Qe?K.get(Qe).bytesPerElement:1,Yn=D.get(Z).currentProgram.getUniforms();for(let Hn=0;Hn<Cn;Hn++)Yn.setValue(A,"_gl_DrawID",Hn),Bt.render(Sn[Hn]/Pt,Ye[Hn])}else if(Y.isInstancedMesh)Bt.renderInstances(at,Qt,Y.count);else if($.isInstancedBufferGeometry){const Sn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ye=Math.min($.instanceCount,Sn);Bt.renderInstances(at,Qt,Ye)}else Bt.render(at,Qt)};function Kn(I,j,$){I.transparent===!0&&I.side===an&&I.forceSinglePass===!1?(I.side=Zn,I.needsUpdate=!0,Nn(I,j,$),I.side=Ps,I.needsUpdate=!0,Nn(I,j,$),I.side=an):Nn(I,j,$)}this.compile=function(I,j,$=null){$===null&&($=I),w=Ve.get($),w.init(j),x.push(w),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),I!==$&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights();const Z=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ke=Y.material;if(ke)if(Array.isArray(ke))for(let Ue=0;Ue<ke.length;Ue++){const ze=ke[Ue];Kn(ze,$,Y),Z.add(ze)}else Kn(ke,$,Y),Z.add(ke)}),w=x.pop(),Z},this.compileAsync=function(I,j,$=null){const Z=this.compile(I,j,$);return new Promise(Y=>{function ke(){if(Z.forEach(function(Ue){D.get(Ue).currentProgram.isReady()&&Z.delete(Ue)}),Z.size===0){Y(I);return}setTimeout(ke,10)}Oe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ee=null;function ur(I){ee&&ee(I)}function ji(){Gn.stop()}function fs(){Gn.start()}const Gn=new bf;Gn.setAnimationLoop(ur),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(I){ee=I,De.setAnimationLoop(I),I===null?Gn.stop():Gn.start()},De.addEventListener("sessionstart",ji),De.addEventListener("sessionend",fs),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;O!==null&&O.renderStart(I,j);const $=De.enabled===!0&&De.isPresenting===!0,Z=P!==null&&(C===null||$)&&P.begin(S,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(j),j=De.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,j,C),w=Ve.get(I,x.length),w.init(j),w.state.textureUnits=y.getTextureUnits(),x.push(w),W.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),re.setFromProjectionMatrix(W,Di,j.reversedDepth),Me=this.localClippingEnabled,be=Je.init(this.clippingPlanes,Me),L=pe.get(I,U.length),L.init(),U.push(L),De.enabled===!0&&De.isPresenting===!0){const Ue=S.xr.getDepthSensingMesh();Ue!==null&&Qn(Ue,j,-1/0,S.sortObjects)}Qn(I,j,0,S.sortObjects),L.finish(),S.sortObjects===!0&&L.sort(X,te),me=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,me&&Ne.addToRenderList(L,I),this.info.render.frame++,be===!0&&Je.beginShadows();const Y=w.state.shadowsArray;if(Fe.render(Y,I,j),be===!0&&Je.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Z&&P.hasRenderPass())===!1){const Ue=L.opaque,ze=L.transmissive;if(w.setupLights(),j.isArrayCamera){const Qe=j.cameras;if(ze.length>0)for(let nt=0,gt=Qe.length;nt<gt;nt++){const Et=Qe[nt];ps(Ue,ze,I,Et)}me&&Ne.render(I);for(let nt=0,gt=Qe.length;nt<gt;nt++){const Et=Qe[nt];Fs(L,I,Et,Et.viewport)}}else ze.length>0&&ps(Ue,ze,I,j),me&&Ne.render(I),Fs(L,I,j)}C!==null&&R===0&&(y.updateMultisampleRenderTarget(C),y.updateRenderTargetMipmap(C)),Z&&P.end(S),I.isScene===!0&&I.onAfterRender(S,I,j),Pe.resetDefaultState(),N=-1,k=null,x.pop(),x.length>0?(w=x[x.length-1],y.setTextureUnits(w.state.textureUnits),be===!0&&Je.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,U.pop(),U.length>0?L=U[U.length-1]:L=null,O!==null&&O.renderEnd()};function Qn(I,j,$,Z){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLightProbeGrid)w.pushLightProbeGrid(I);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||re.intersectsSprite(I)){Z&&ce.setFromMatrixPosition(I.matrixWorld).applyMatrix4(W);const Ue=we.update(I),ze=I.material;ze.visible&&L.push(I,Ue,ze,$,ce.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||re.intersectsObject(I))){const Ue=we.update(I),ze=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ce.copy(I.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ce.copy(Ue.boundingSphere.center)),ce.applyMatrix4(I.matrixWorld).applyMatrix4(W)),Array.isArray(ze)){const Qe=Ue.groups;for(let nt=0,gt=Qe.length;nt<gt;nt++){const Et=Qe[nt],at=ze[Et.materialIndex];at&&at.visible&&L.push(I,Ue,at,$,ce.z,Et)}}else ze.visible&&L.push(I,Ue,ze,$,ce.z,null)}}const ke=I.children;for(let Ue=0,ze=ke.length;Ue<ze;Ue++)Qn(ke[Ue],j,$,Z)}function Fs(I,j,$,Z){const{opaque:Y,transmissive:ke,transparent:Ue}=I;w.setupLightsView($),be===!0&&Je.setGlobalState(S.clippingPlanes,$),Z&&he.viewport(B.copy(Z)),Y.length>0&&Os(Y,j,$),ke.length>0&&Os(ke,j,$),Ue.length>0&&Os(Ue,j,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ps(I,j,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const at=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new zi(1,1,{generateMipmaps:!0,type:at?cs:ii,minFilter:Ts,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const ke=w.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||B;ke.setSize(Ue.z*S.transmissionResolutionScale,Ue.w*S.transmissionResolutionScale);const ze=S.getRenderTarget(),Qe=S.getActiveCubeFace(),nt=S.getActiveMipmapLevel();S.setRenderTarget(ke),S.getClearColor(le),ye=S.getClearAlpha(),ye<1&&S.setClearColor(16777215,.5),S.clear(),me&&Ne.render($);const gt=S.toneMapping;S.toneMapping=Oi;const Et=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),be===!0&&Je.setGlobalState(S.clippingPlanes,Z),Os(I,$,Z),y.updateMultisampleRenderTarget(ke),y.updateRenderTargetMipmap(ke),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ft=0,Qt=j.length;Ft<Qt;Ft++){const Te=j[Ft],{object:Bt,geometry:Sn,material:Ye,group:Cn}=Te;if(Ye.side===an&&Bt.layers.test(Z.layers)){const Pt=Ye.side;Ye.side=Zn,Ye.needsUpdate=!0,ks(Bt,$,Z,Sn,Ye,Cn),Ye.side=Pt,Ye.needsUpdate=!0,at=!0}}at===!0&&(y.updateMultisampleRenderTarget(ke),y.updateRenderTargetMipmap(ke))}S.setRenderTarget(ze,Qe,nt),S.setClearColor(le,ye),Et!==void 0&&(Z.viewport=Et),S.toneMapping=gt}function Os(I,j,$){const Z=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,ke=I.length;Y<ke;Y++){const Ue=I[Y],{object:ze,geometry:Qe,group:nt}=Ue;let gt=Ue.material;gt.allowOverride===!0&&Z!==null&&(gt=Z),ze.layers.test($.layers)&&ks(ze,j,$,Qe,gt,nt)}}function ks(I,j,$,Z,Y,ke){I.onBeforeRender(S,j,$,Z,Y,ke),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(S,j,$,Z,I,ke),Y.transparent===!0&&Y.side===an&&Y.forceSinglePass===!1?(Y.side=Zn,Y.needsUpdate=!0,S.renderBufferDirect($,j,Z,Y,I,ke),Y.side=Ps,Y.needsUpdate=!0,S.renderBufferDirect($,j,Z,Y,I,ke),Y.side=an):S.renderBufferDirect($,j,Z,Y,I,ke),I.onAfterRender(S,j,$,Z,Y,ke)}function Nn(I,j,$){j.isScene!==!0&&(j=Ee);const Z=D.get(I),Y=w.state.lights,ke=w.state.shadowsArray,Ue=Y.state.version,ze=Ce.getParameters(I,Y.state,ke,j,$,w.state.lightProbeGridArray),Qe=Ce.getProgramCacheKey(ze);let nt=Z.programs;Z.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,Z.fog=j.fog;const gt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Z.envMap=H.get(I.envMap||Z.environment,gt),Z.envMapRotation=Z.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",Kt),nt=new Map,Z.programs=nt);let Et=nt.get(Qe);if(Et!==void 0){if(Z.currentProgram===Et&&Z.lightsStateVersion===Ue)return Bs(I,ze),Et}else ze.uniforms=Ce.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,$,ze),I.onBeforeCompile(ze,S),Et=Ce.acquireProgram(ze,Qe),nt.set(Qe,Et),Z.uniforms=ze.uniforms;const at=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(at.clippingPlanes=Je.uniform),Bs(I,ze),Z.needsLights=fn(I),Z.lightsStateVersion=Ue,Z.needsLights&&(at.ambientLightColor.value=Y.state.ambient,at.lightProbe.value=Y.state.probe,at.directionalLights.value=Y.state.directional,at.directionalLightShadows.value=Y.state.directionalShadow,at.spotLights.value=Y.state.spot,at.spotLightShadows.value=Y.state.spotShadow,at.rectAreaLights.value=Y.state.rectArea,at.ltc_1.value=Y.state.rectAreaLTC1,at.ltc_2.value=Y.state.rectAreaLTC2,at.pointLights.value=Y.state.point,at.pointLightShadows.value=Y.state.pointShadow,at.hemisphereLights.value=Y.state.hemi,at.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,at.spotLightMatrix.value=Y.state.spotLightMatrix,at.spotLightMap.value=Y.state.spotLightMap,at.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.lightProbeGrid=w.state.lightProbeGridArray.length>0,Z.currentProgram=Et,Z.uniformsList=null,Et}function zs(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=Co.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Bs(I,j){const $=D.get(I);$.outputColorSpace=j.outputColorSpace,$.batching=j.batching,$.batchingColor=j.batchingColor,$.instancing=j.instancing,$.instancingColor=j.instancingColor,$.instancingMorph=j.instancingMorph,$.skinning=j.skinning,$.morphTargets=j.morphTargets,$.morphNormals=j.morphNormals,$.morphColors=j.morphColors,$.morphTargetsCount=j.morphTargetsCount,$.numClippingPlanes=j.numClippingPlanes,$.numIntersection=j.numClipIntersection,$.vertexAlphas=j.vertexAlphas,$.vertexTangents=j.vertexTangents,$.toneMapping=j.toneMapping}function Vs(I,j){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;b.setFromMatrixPosition(j.matrixWorld);for(let $=0,Z=I.length;$<Z;$++){const Y=I[$];if(Y.texture!==null&&Y.boundingBox.containsPoint(b))return Y}return null}function ms(I,j,$,Z,Y){j.isScene!==!0&&(j=Ee),y.resetTextureUnits();const ke=j.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?j.environment:null,ze=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Dt.workingColorSpace,Qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,nt=H.get(Z.envMap||Ue,Qe),gt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Et=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),at=!!$.morphAttributes.position,Ft=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color;let Te=Oi;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=S.toneMapping);const Bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Sn=Bt!==void 0?Bt.length:0,Ye=D.get(Z),Cn=w.state.lights;if(be===!0&&(Me===!0||I!==k)){const Xt=I===k&&Z.id===N;Je.setState(Z,I,Xt)}let Pt=!1;Z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Cn.state.version||Ye.outputColorSpace!==ze||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==nt||Z.fog===!0&&Ye.fog!==ke||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Je.numPlanes||Ye.numIntersection!==Je.numIntersection)||Ye.vertexAlphas!==gt||Ye.vertexTangents!==Et||Ye.morphTargets!==at||Ye.morphNormals!==Ft||Ye.morphColors!==Qt||Ye.toneMapping!==Te||Ye.morphTargetsCount!==Sn||!!Ye.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Pt=!0):(Pt=!0,Ye.__version=Z.version);let Yn=Ye.currentProgram;Pt===!0&&(Yn=Nn(Z,j,Y),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Yn,Ye));let Hn=!1,$n=!1,Xi=!1;const Wt=Yn.getUniforms(),en=Ye.uniforms;if(he.useProgram(Yn.program)&&(Hn=!0,$n=!0,Xi=!0),Z.id!==N&&(N=Z.id,$n=!0),Ye.needsLights){const Xt=Vs(w.state.lightProbeGridArray,Y);Ye.lightProbeGrid!==Xt&&(Ye.lightProbeGrid=Xt,$n=!0)}if(Hn||k!==I){he.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Wt.setValue(A,"projectionMatrix",I.projectionMatrix),Wt.setValue(A,"viewMatrix",I.matrixWorldInverse);const xi=Wt.map.cameraPosition;xi!==void 0&&xi.setValue(A,ue.setFromMatrixPosition(I.matrixWorld)),Xe.logarithmicDepthBuffer&&Wt.setValue(A,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Wt.setValue(A,"isOrthographic",I.isOrthographicCamera===!0),k!==I&&(k=I,$n=!0,Xi=!0)}if(Ye.needsLights&&(Cn.state.directionalShadowMap.length>0&&Wt.setValue(A,"directionalShadowMap",Cn.state.directionalShadowMap,y),Cn.state.spotShadowMap.length>0&&Wt.setValue(A,"spotShadowMap",Cn.state.spotShadowMap,y),Cn.state.pointShadowMap.length>0&&Wt.setValue(A,"pointShadowMap",Cn.state.pointShadowMap,y)),Y.isSkinnedMesh){Wt.setOptional(A,Y,"bindMatrix"),Wt.setOptional(A,Y,"bindMatrixInverse");const Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Wt.setValue(A,"boneTexture",Xt.boneTexture,y))}Y.isBatchedMesh&&(Wt.setOptional(A,Y,"batchingTexture"),Wt.setValue(A,"batchingTexture",Y._matricesTexture,y),Wt.setOptional(A,Y,"batchingIdTexture"),Wt.setValue(A,"batchingIdTexture",Y._indirectTexture,y),Wt.setOptional(A,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Wt.setValue(A,"batchingColorTexture",Y._colorsTexture,y));const ci=$.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&dt.update(Y,$,Yn),($n||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,Wt.setValue(A,"receiveShadow",Y.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&j.environment!==null&&(en.envMapIntensity.value=j.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Wv()),$n){if(Wt.setValue(A,"toneMappingExposure",S.toneMappingExposure),Ye.needsLights&&_n(en,Xi),ke&&Z.fog===!0&&Q.refreshFogUniforms(en,ke),Q.refreshMaterialUniforms(en,Z,ve,_e,w.state.transmissionRenderTarget[I.id]),Ye.needsLights&&Ye.lightProbeGrid){const Xt=Ye.lightProbeGrid;en.probesSH.value=Xt.texture,en.probesMin.value.copy(Xt.boundingBox.min),en.probesMax.value.copy(Xt.boundingBox.max),en.probesResolution.value.copy(Xt.resolution)}Co.upload(A,zs(Ye),en,y)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Co.upload(A,zs(Ye),en,y),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Wt.setValue(A,"center",Y.center),Wt.setValue(A,"modelViewMatrix",Y.modelViewMatrix),Wt.setValue(A,"normalMatrix",Y.normalMatrix),Wt.setValue(A,"modelMatrix",Y.matrixWorld),Z.uniformsGroups!==void 0){const Xt=Z.uniformsGroups;for(let xi=0,ne=Xt.length;xi<ne;xi++){const oe=Xt[xi];ae.update(oe,Yn),ae.bind(oe,Yn)}}return Yn}function _n(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function fn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,j,$){const Z=D.get(I);Z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),D.get(I.texture).__webglTexture=j,D.get(I.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){const $=D.get(I);$.__webglFramebuffer=j,$.__useDefaultFramebuffer=j===void 0};const Ha=A.createFramebuffer();this.setRenderTarget=function(I,j=0,$=0){C=I,F=j,R=$;let Z=null,Y=!1,ke=!1;if(I){const ze=D.get(I);if(ze.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(A.FRAMEBUFFER,ze.__webglFramebuffer),B.copy(I.viewport),G.copy(I.scissor),ie=I.scissorTest,he.viewport(B),he.scissor(G),he.setScissorTest(ie),N=-1;return}else if(ze.__webglFramebuffer===void 0)y.setupRenderTarget(I);else if(ze.__hasExternalTextures)y.rebindTextures(I,D.get(I.texture).__webglTexture,D.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const gt=I.depthTexture;if(ze.__boundDepthTexture!==gt){if(gt!==null&&D.has(gt)&&(I.width!==gt.image.width||I.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(I)}}const Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(ke=!0);const nt=D.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[j])?Z=nt[j][$]:Z=nt[j],Y=!0):I.samples>0&&y.useMultisampledRTT(I)===!1?Z=D.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?Z=nt[$]:Z=nt,B.copy(I.viewport),G.copy(I.scissor),ie=I.scissorTest}else B.copy(se).multiplyScalar(ve).floor(),G.copy(Re).multiplyScalar(ve).floor(),ie=ge;if($!==0&&(Z=Ha),he.bindFramebuffer(A.FRAMEBUFFER,Z)&&he.drawBuffers(I,Z),he.viewport(B),he.scissor(G),he.setScissorTest(ie),Y){const ze=D.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+j,ze.__webglTexture,$)}else if(ke){const ze=j;for(let Qe=0;Qe<I.textures.length;Qe++){const nt=D.get(I.textures[Qe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Qe,nt.__webglTexture,$,ze)}}else if(I!==null&&$!==0){const ze=D.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ze.__webglTexture,$)}N=-1},this.readRenderTargetPixels=function(I,j,$,Z,Y,ke,Ue,ze=0){if(!(I&&I.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=D.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Qe=Qe[Ue]),Qe){he.bindFramebuffer(A.FRAMEBUFFER,Qe);try{const nt=I.textures[ze],gt=nt.format,Et=nt.type;if(I.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ze),!Xe.textureFormatReadable(gt)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Et)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-Z&&$>=0&&$<=I.height-Y&&A.readPixels(j,$,Z,Y,V.convert(gt),V.convert(Et),ke)}finally{const nt=C!==null?D.get(C).__webglFramebuffer:null;he.bindFramebuffer(A.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,j,$,Z,Y,ke,Ue,ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=D.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Qe=Qe[Ue]),Qe)if(j>=0&&j<=I.width-Z&&$>=0&&$<=I.height-Y){he.bindFramebuffer(A.FRAMEBUFFER,Qe);const nt=I.textures[ze],gt=nt.format,Et=nt.type;if(I.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ze),!Xe.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,at),A.bufferData(A.PIXEL_PACK_BUFFER,ke.byteLength,A.STREAM_READ),A.readPixels(j,$,Z,Y,V.convert(gt),V.convert(Et),0);const Ft=C!==null?D.get(C).__webglFramebuffer:null;he.bindFramebuffer(A.FRAMEBUFFER,Ft);const Qt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await f0(A,Qt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,at),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ke),A.deleteBuffer(at),A.deleteSync(Qt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,$=0){const Z=Math.pow(2,-$),Y=Math.floor(I.image.width*Z),ke=Math.floor(I.image.height*Z),Ue=j!==null?j.x:0,ze=j!==null?j.y:0;y.setTexture2D(I,0),A.copyTexSubImage2D(A.TEXTURE_2D,$,0,0,Ue,ze,Y,ke),he.unbindTexture()};const gs=A.createFramebuffer(),Ai=A.createFramebuffer();this.copyTextureToTexture=function(I,j,$=null,Z=null,Y=0,ke=0){let Ue,ze,Qe,nt,gt,Et,at,Ft,Qt;const Te=I.isCompressedTexture?I.mipmaps[ke]:I.image;if($!==null)Ue=$.max.x-$.min.x,ze=$.max.y-$.min.y,Qe=$.isBox3?$.max.z-$.min.z:1,nt=$.min.x,gt=$.min.y,Et=$.isBox3?$.min.z:0;else{const en=Math.pow(2,-Y);Ue=Math.floor(Te.width*en),ze=Math.floor(Te.height*en),I.isDataArrayTexture?Qe=Te.depth:I.isData3DTexture?Qe=Math.floor(Te.depth*en):Qe=1,nt=0,gt=0,Et=0}Z!==null?(at=Z.x,Ft=Z.y,Qt=Z.z):(at=0,Ft=0,Qt=0);const Bt=V.convert(j.format),Sn=V.convert(j.type);let Ye;j.isData3DTexture?(y.setTexture3D(j,0),Ye=A.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(y.setTexture2DArray(j,0),Ye=A.TEXTURE_2D_ARRAY):(y.setTexture2D(j,0),Ye=A.TEXTURE_2D),he.activeTexture(A.TEXTURE0),he.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,j.flipY),he.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),he.pixelStorei(A.UNPACK_ALIGNMENT,j.unpackAlignment);const Cn=he.getParameter(A.UNPACK_ROW_LENGTH),Pt=he.getParameter(A.UNPACK_IMAGE_HEIGHT),Yn=he.getParameter(A.UNPACK_SKIP_PIXELS),Hn=he.getParameter(A.UNPACK_SKIP_ROWS),$n=he.getParameter(A.UNPACK_SKIP_IMAGES);he.pixelStorei(A.UNPACK_ROW_LENGTH,Te.width),he.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Te.height),he.pixelStorei(A.UNPACK_SKIP_PIXELS,nt),he.pixelStorei(A.UNPACK_SKIP_ROWS,gt),he.pixelStorei(A.UNPACK_SKIP_IMAGES,Et);const Xi=I.isDataArrayTexture||I.isData3DTexture,Wt=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const en=D.get(I),ci=D.get(j),Xt=D.get(en.__renderTarget),xi=D.get(ci.__renderTarget);he.bindFramebuffer(A.READ_FRAMEBUFFER,Xt.__webglFramebuffer),he.bindFramebuffer(A.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let ne=0;ne<Qe;ne++)Xi&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,D.get(I).__webglTexture,Y,Et+ne),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,D.get(j).__webglTexture,ke,Qt+ne)),A.blitFramebuffer(nt,gt,Ue,ze,at,Ft,Ue,ze,A.DEPTH_BUFFER_BIT,A.NEAREST);he.bindFramebuffer(A.READ_FRAMEBUFFER,null),he.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||D.has(I)){const en=D.get(I),ci=D.get(j);he.bindFramebuffer(A.READ_FRAMEBUFFER,gs),he.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ai);for(let Xt=0;Xt<Qe;Xt++)Xi?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,en.__webglTexture,Y,Et+Xt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,en.__webglTexture,Y),Wt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ci.__webglTexture,ke,Qt+Xt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ci.__webglTexture,ke),Y!==0?A.blitFramebuffer(nt,gt,Ue,ze,at,Ft,Ue,ze,A.COLOR_BUFFER_BIT,A.NEAREST):Wt?A.copyTexSubImage3D(Ye,ke,at,Ft,Qt+Xt,nt,gt,Ue,ze):A.copyTexSubImage2D(Ye,ke,at,Ft,nt,gt,Ue,ze);he.bindFramebuffer(A.READ_FRAMEBUFFER,null),he.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Wt?I.isDataTexture||I.isData3DTexture?A.texSubImage3D(Ye,ke,at,Ft,Qt,Ue,ze,Qe,Bt,Sn,Te.data):j.isCompressedArrayTexture?A.compressedTexSubImage3D(Ye,ke,at,Ft,Qt,Ue,ze,Qe,Bt,Te.data):A.texSubImage3D(Ye,ke,at,Ft,Qt,Ue,ze,Qe,Bt,Sn,Te):I.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ke,at,Ft,Ue,ze,Bt,Sn,Te.data):I.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ke,at,Ft,Te.width,Te.height,Bt,Te.data):A.texSubImage2D(A.TEXTURE_2D,ke,at,Ft,Ue,ze,Bt,Sn,Te);he.pixelStorei(A.UNPACK_ROW_LENGTH,Cn),he.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Pt),he.pixelStorei(A.UNPACK_SKIP_PIXELS,Yn),he.pixelStorei(A.UNPACK_SKIP_ROWS,Hn),he.pixelStorei(A.UNPACK_SKIP_IMAGES,$n),ke===0&&j.generateMipmaps&&A.generateMipmap(Ye),he.unbindTexture()},this.initRenderTarget=function(I){D.get(I).__webglFramebuffer===void 0&&y.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?y.setTextureCube(I,0):I.isData3DTexture?y.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?y.setTexture2DArray(I,0):y.setTexture2D(I,0),he.unbindTexture()},this.resetState=function(){F=0,R=0,C=null,he.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}function Xv(i,e){const t=new Set;i.traverse(s=>{if(!(s instanceof $e))return;const r=Array.isArray(s.material)?s.material:[s.material];for(const a of r)a instanceof ri&&t.add(a)});const n=new ut(e).lerp(new ut(12903423),.7);for(const s of t)s.onBeforeCompile=r=>{r.uniforms.robotEdgeTint={value:n},r.fragmentShader=`uniform vec3 robotEdgeTint;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
        float edge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float upperEdge = mix(0.38, 1.0, smoothstep(-0.5, 0.7, normal.y));
        outgoingLight += robotEdgeTint * edge * edge * upperEdge * 0.18;
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"robot-edge-light"}function qv(){const i=new mi({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.27}},vertexShader:`varying vec2 vGroundUv;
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
      }`}),e=new $e(new Ui(2,2),i);return e.rotation.x=-Math.PI/2,{mesh:e,update(t,n,s,r){const a=Math.max(0,t.y-n),o=1+Math.min(a,3)*.23;e.position.set(t.x,n+.025,t.z),e.rotation.z=s,e.scale.set(o*(r?.94:.68),o*(r?1.28:.69),1),i.uniforms.opacity.value=.32/(1+a*.85)}}}function Jd(){const i=new Tt,e=new Ot({transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1}),t=new Bn(1,.035,6,30),n=new lr(.15),s=new $e(t,e);s.rotation.x=-Math.PI/2,i.add(s);const r=Array.from({length:9},()=>{const l=new $e(n,e);return i.add(l),l});let a=null,o=0,c=0;return i.visible=!1,{root:i,start(l,u,d,h=l.reach){a=l,o=0,c=h,i.position.copy(u),i.rotation.y=d,i.visible=!0,e.color.setHex(l.color)},update(l){if(!a)return;o+=l;const u=o/.52;if(u>=1){i.visible=!1,a=null;return}const d=a.shape,h=d!=="orb"&&d!=="arc"&&d!=="spikes",f=d==="shield"?1.3:Math.max(1,c*u);e.opacity=1-u*.84,s.visible=h,s.position.y=d==="clock"?.7:d==="shield"?1.3:.14,s.scale.setScalar(f);for(let m=0;m<r.length;m++){const v=r[m],p=(m-4)*.17,g=h?m*Math.PI*2/9+(d==="vortex"?u*3:0):p,_=d==="meteor"?c*.62:f,M=d==="orb"?0:Math.sin(g)*_,b=d==="orb"?c*u+(m-4)*.22:Math.cos(g)*_,L=d==="arc"?1.12+.6*Math.sin(m+u*4):d==="orb"?1.45+Math.sin(m+u*8)*.2:h?.23+Math.sin(u*Math.PI)*.6:1.05,w=d==="meteor"?(1-u)*(3.6+m*.26):d==="vortex"?L+m*.24:L;v.position.set(M,w,b),v.rotation.set(u*4+m,u*7+g,g),v.scale.setScalar((d==="orb"?2.6:d==="spikes"?1.65:1.1)*(1-u*.54)),(d==="spikes"||d==="spikeRing")&&(v.scale.y*=3.1)}}}}const Zv={ostronauti:{exponent:.87,sections:[[-.434,.09,.07,.075],[-.409,.238,.235,.226],[-.346,.382,.345,.326],[-.239,.467,.388,.386],[-.087,.504,.413,.423],[.087,.507,.414,.436],[.218,.464,.392,.401],[.328,.372,.33,.336],[.403,.232,.227,.214],[.437,.03,.034,.032]]},cabecaDura:{exponent:.8,sections:[[-.406,.14,.124,.13],[-.372,.357,.295,.273],[-.291,.443,.379,.329],[-.138,.499,.429,.389],[.012,.538,.442,.421],[.155,.521,.425,.415],[.289,.445,.373,.378],[.393,.318,.272,.282],[.451,.157,.148,.164],[.469,.03,.033,.036]]},martelaca:{exponent:.61,sections:[[-.249,.112,.115,.114],[-.232,.269,.256,.236],[-.189,.365,.32,.305],[-.093,.411,.354,.342],[.07,.423,.354,.355],[.198,.391,.334,.344],[.292,.326,.292,.299],[.365,.226,.211,.222],[.402,.087,.083,.097]]},espinhoso:{exponent:.53,sections:[[-.18,.09,.102,.088],[-.162,.256,.227,.196],[-.093,.365,.268,.234],[.071,.397,.278,.25],[.193,.382,.262,.25],[.263,.31,.224,.218],[.301,.213,.168,.17],[.31,.07,.062,.058]]},magico:{exponent:.89,sections:[[-.186,.054,.285,.059],[-.147,.111,.312,.066],[-.106,.156,.334,.102],[-.053,.202,.353,.138],[.012,.228,.371,.163],[.084,.235,.366,.178],[.151,.227,.361,.177],[.213,.222,.35,.171],[.286,.201,.324,.142],[.352,.14,.274,.09],[.372,.068,.222,.038]]},senhorTempo:{exponent:.73,sections:[[-.182,.072,.266,.07],[-.151,.125,.305,.1],[-.094,.17,.329,.129],[-.032,.216,.348,.151],[.036,.229,.351,.177],[.105,.224,.349,.168],[.173,.216,.341,.161],[.235,.21,.322,.153],[.297,.16,.282,.123],[.328,.054,.192,.059]]},lancaChamas:{exponent:.88,sections:[[.155,.08,.254,.106],[.217,.148,.321,.199],[.292,.224,.39,.246],[.386,.277,.425,.287],[.501,.289,.438,.305],[.593,.292,.427,.293],[.691,.249,.388,.246],[.782,.177,.338,.211],[.842,.085,.264,.158]]}};function Jr(i){const{sections:e,exponent:t}=Zv[i],n=32,s=[],r=[],a=[],o=e[0][0],c=e.at(-1)[0],l=f=>Math.sign(f)*Math.abs(f)**t,u=[];for(let f=0;f<e.length-1;f++){const m=e[f],v=e[f+1];u.push(m),u.push([0,1,2,3].map(p=>{const g=e[f-1]?.[p]??m[p],_=e[f+2]?.[p]??v[p],M=(9*(m[p]+v[p])-g-_)/16;return wn.clamp(M,Math.min(m[p],v[p]),Math.max(m[p],v[p]))}))}u.push(e.at(-1)),u.forEach(([f,m,v,p],g)=>{for(let _=0;_<n;_++){const M=_/n*Math.PI*2,b=v+p,L=(v-p)/2;if(s.push(m*l(Math.sin(M)),f,L+b*.5*l(Math.cos(M))),r.push(_/n,(f-o)/(c-o)),g<u.length-1){const w=g*n+_,U=g*n+(_+1)%n;a.push(w,U,w+n,U,U+n,w+n)}}});const d=(u.length-1)*n;s.push(0,o,(u[0][2]-u[0][3])*.5,0,c,(u.at(-1)[2]-u.at(-1)[3])*.5),r.push(.5,0,.5,1);for(let f=0;f<n;f++){const m=(f+1)%n;a.push(d+n,m,f,d+n+1,d+f,d+m)}const h=new Ht;return h.setAttribute("position",new ct(s,3)),h.setAttribute("uv",new ct(r,2)),h.setIndex(a),h.computeVertexNormals(),h}function Ga(i){const e=i.clone(),t=128,n=64,s=new Uint8Array(t*n*4);for(let a=0;a<n;a++)for(let o=0;o<t;o++){const c=(a*t+o)*4,l=(o*39+a*17+o*a*7)%13/13,u=1.6*Math.sin(a*.43)+1.1*Math.sin(a*1.19),d=Math.round(247+u+l*4);s[c]=s[c+1]=s[c+2]=d,s[c+3]=255}const r=new fu(s,t,n);return r.colorSpace=Pn,r.wrapS=Is,r.minFilter=Ts,r.magFilter=Ln,r.generateMipmaps=!0,r.needsUpdate=!0,e.map=r,e}const ha=new z;function ui(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ha.copy(e),ha[n]=0,ha.normalize();const l=.5*a/(a+o),u=1-ha.angleTo(i)/c;return Math.sign(ha[t])===1?u*l:o/(a+o)+l+l*(1-u)}class Us extends Ti{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,v=new z,p=.5/a;for(let g=0,_=0;g<d.length;g+=3,_+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[g+0]=u.x*Math.sign(c.x)+l.x*r,d[g+1]=u.y*Math.sign(c.y)+l.y*r,d[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[_+0]=ui(v,l,"z","y",r,n),f[_+1]=1-ui(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-ui(v,l,"z","y",r,n),f[_+1]=1-ui(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-ui(v,l,"x","z",r,e),f[_+1]=ui(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-ui(v,l,"x","z",r,e),f[_+1]=1-ui(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-ui(v,l,"x","y",r,e),f[_+1]=1-ui(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=ui(v,l,"x","y",r,e),f[_+1]=1-ui(v,l,"y","x",r,t);break}}static fromJSON(e){return new Us(e.width,e.height,e.depth,e.segments,e.radius)}}function Yv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ht;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(const u in r){const d=Kd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const m=Kd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Kd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new kn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);o.setComponent(h+d,m,v)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Kr(i,e){i.updateWorldMatrix(!0,!0);const t=i.matrixWorld.clone().invert(),n=new Map;for(const s of e){const r=s.material;if(!(r instanceof ri||r instanceof Gr||r instanceof Bi||r instanceof Ot)||r.transparent||r.map||r.vertexColors)continue;const a=r instanceof ri?[r.roughness,r.metalness]:r instanceof Gr?[r.shininess,r.specular.getHex()]:[],o=r instanceof Ot?[]:[r.emissive.getHex(),r.emissiveIntensity],c=[r.type,r.side,r.toneMapped,...a,...o,s.castShadow,s.receiveShadow].join("/"),l=n.get(c)??[];l.push(s),n.set(c,l)}for(const s of n.values()){if(s.length<2)continue;const r=s.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(const p of Object.keys(d.attributes))p!=="position"&&p!=="normal"&&d.deleteAttribute(p);d.applyMatrix4(new jt().multiplyMatrices(t,u.matrixWorld));const{r:h,g:f,b:m}=u.material.color,v=new Float32Array(d.getAttribute("position").count*3);for(let p=0;p<v.length;p+=3)v[p]=h,v[p+1]=f,v[p+2]=m;return d.setAttribute("color",new kn(v,3)),d}),a=Yv(r);for(const u of r)u.dispose();if(!a)continue;const o=s[0],c=o.material.clone();c.color.setHex(16777215),c.vertexColors=!0;const l=new $e(a,c);l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow;for(const u of s)u.removeFromParent();i.add(l)}}const bo={duration:2.5,cooldown:5,energy:12};function $v(i,e){return e>0?0:i}function Jv(){const i=new Tt,e=new ri({color:14016740,roughness:.39,metalness:.17}),t=C=>{const N=e.clone();return N.color.setHex(C),N},n=t(4229311),s=t(2377057),r=t(2963266),a=t(15178578),o=new Ot({color:16775402}),c=new Ot({color:2635593}),l=new Ot({color:5564398}),u=new Vn(1,20,14),d=[];function h(C,N,k,B=0){const G=new Tt;return G.position.set(N,k,B),C.add(G),d.push(G),G}function f(C,N,k,B,G,ie){const le=new $e(N,k);return le.position.set(B,G,ie),le.castShadow=k===e||k===n||k===s,C.add(le),le}function m(C,N,k,B,G,ie=0,le=0,ye=0){return f(C,new Us(k,B,G,1,Math.min(k,B,G)*.39),N,ie,le,ye)}function v(C,N,k,B,G,ie,le,ye){const J=f(C,u,N,k,B,G);return J.scale.set(ie,le,ye),J}function p(C,N,k,B,G,ie,le){return f(C,new zn(k,k,B,12),N,G,ie,le)}const g=h(i,0,0);m(g,s,.66,.31,.47,0,1.01);for(const C of[1.23,1.31,1.39])p(g,r,.25,.055,0,C,0);m(g,e,.92,.57,.65,0,1.68),m(g,n,.3,.26,.1,0,1.72,.341);for(const C of[-1,1]){m(g,n,.11,.21,.085,C*.3,1.64,.303).rotation.z=C*-.61,v(g,a,C*.069,1.78,.401,.024,.024,.013),m(g,e,.27,.57,.26,C*.207,1.68,-.419),m(g,a,.21,.095,.23,C*.207,1.97,-.428),m(g,s,.135,.095,.035,C*.207,1.84,-.56);const N=new cr([new z(C*.218,1.64,-.56),new z(C*.204,1.43,-.57),new z(C*.112,1.42,-.56),new z(C*.087,1.52,-.56)]);f(g,new Ds(N,8,.025,6,!1),a,0,0,0)}m(g,s,.19,.44,.14,0,1.65,-.48),p(g,s,.22,.18,0,2.02,0),p(g,l,.231,.047,0,1.99,0),p(g,l,.2,.037,0,2.1,0);const _=h(g,0,2.46);f(_,Jr("cabecaDura"),Ga(e),0,0,0).castShadow=!0,m(_,s,.156,.103,.051,0,-.2,-.371);for(const C of[-.048,0,.048])m(_,r,.017,.058,.017,C,-.2,-.401);const M=new Vn(1,12,10,Math.PI*.37,Math.PI*.26,0,1.12);f(_,M,n,0,0,0).scale.set(.569,.5,.472),m(_,n,.22,.21,.045,0,.3,.369).rotation.x=-.66;for(const C of[-1,1])p(_,r,.2,.12,C*.52,0,0).rotation.z=Math.PI/2,p(_,n,.162,.09,C*.58,0,0).rotation.z=Math.PI/2,p(_,a,.111,.03,C*.627,0,0).rotation.z=Math.PI/2,p(_,r,.025,.25,C*.285,.448,-.063).rotation.z=C*-.37,v(_,r,C*.33,.563,-.063,.047,.047,.047),v(_,o,C*.183,.015,.436,.103,.113,.043),v(_,c,C*.173,.024,.471,.058,.077,.021),v(_,o,C*.173-.015,.059,.481,.017,.02,.008),m(_,r,.2,.057,.068,C*.18,.131,.426).rotation.z=C*.35;const L=new zr;L.moveTo(-.14,0),L.quadraticCurveTo(0,-.061,.14,.007),L.quadraticCurveTo(.1,-.127,0,-.135),L.quadraticCurveTo(-.105,-.123,-.14,0),f(_,new Ua(L,10),r,0,-.139,.436);const w=new zr;w.moveTo(-.113,-.016),w.quadraticCurveTo(0,-.054,.113,-.01),w.quadraticCurveTo(.061,-.08,0,-.081),w.quadraticCurveTo(-.066,-.08,-.113,-.016),f(_,new Ua(w,10),o,0,-.139,.439);const U=[-1,1].map(C=>{const N=h(g,C*.53,1.85);m(N,a,.42,.27,.51,0,.01),m(N,n,.43,.32,.49,0,.061),m(N,e,.24,.32,.28,0,-.22);const k=h(N,0,-.39);v(k,r,0,0,0,.134,.135,.12),m(k,n,.33,.31,.35,0,-.18),p(k,a,.159,.053,0,-.31,0),m(k,s,.24,.18,.23,0,-.41,.013);for(const ie of[-.073,0,.073])m(k,e,.06,.121,.13,ie,-.493,.051);const B=h(g,C*.233,.94);m(B,e,.33,.44,.4,0,-.18);const G=h(B,0,-.43);return v(G,r,0,0,0,.135,.14,.139),m(G,a,.24,.22,.078,0,-.015,.149),m(G,n,.35,.32,.4,0,-.22,.015),m(G,s,.38,.17,.54,0,-.398,.087),m(G,e,.33,.13,.34,0,-.375,.206),{side:C,shoulder:N,elbow:k,hip:B,knee:G}});for(const C of d)Kr(C,C.children.filter(N=>N instanceof $e));const x=new Tt;x.position.set(-.72,1.53,.84),g.add(x);const P=new Ot({color:5758975,transparent:!0,opacity:.3,side:an,depthWrite:!1,blending:Ta}),S=new Ot({color:8323060,toneMapped:!1}),T=new Ot({color:15903602,toneMapped:!1});f(x,new Bo(.73,32),P,0,0,0),f(x,new Bn(.73,.035,7,32),S,0,0,.012);const O=f(x,new Bn(.52,.02,6,6),T,0,0,.026);f(x,new Bo(.12,6),S,0,0,.038),x.visible=!1;let F=0,R=0;return{root:i,animate(C,N,k,B,G,ie,le){const ye=1-Math.exp(-C*14),J=(ve,X)=>wn.lerp(ve,X,ye),_e=le>0;F=J(F,B?k:0),R+=C*(5+k*8)*F,g.position.y=J(g.position.y,Math.abs(Math.sin(R))*F*.045-G*.15),g.rotation.x=J(g.rotation.x,F*.11+G*.2),_.rotation.z=Math.sin(N*2)*.025,_.rotation.x=J(_.rotation.x,-g.rotation.x*.48),x.visible=_e,x.scale.setScalar(.95+.045*Math.sin(N*8)),O.rotation.z=N*.65,P.opacity=.28+.07*Math.sin(N*6);for(const{side:ve,shoulder:X,elbow:te,hip:se,knee:Re}of U){const ge=Math.sin(R)*F*ve,re=Math.sign(ie)===ve?Math.abs(ie):0,be=_e&&ve===-1;X.rotation.x=J(X.rotation.x,be?-.81:-ge*.64-re*1.48+(B?0:-.24)),X.rotation.z=J(X.rotation.z,ve*(be?.43:.19)),te.rotation.x=J(te.rotation.x,be?-.71:-.16-Math.abs(ge)*.37-re*.29),se.rotation.x=J(se.rotation.x,B?ge*.64-G*.31:-.52+ve*.12),Re.rotation.x=J(Re.rotation.x,B?Math.max(0,-ge)*.74+G*.74:.78)}}}}function Kv(i){const e=[],t=[];i.forEach(([r,a,o],c)=>{for(let l=0;l<=10;l++){const u=l/10*2-1;if(e.push(u*a,r,o-.11*Math.pow(Math.abs(u),1.55)),c<i.length-1&&l<10){const d=c*11+l;t.push(d,d+1,d+10+1,d+1,d+10+2,d+10+1)}}});const s=new Ht;return s.setAttribute("position",new ct(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function Fa(i,e,t){const n=new zr;return n.moveTo(-i/2,e*.26),n.quadraticCurveTo(i*.02,e*.69,i/2,e*.41*t),n.quadraticCurveTo(i*.49,-e*.46,i*.06,-e*.49),n.quadraticCurveTo(-i*.31,-e*.48,-i/2,e*.26),new Ua(n,12)}function Qd(i,e){const t=new Vn(1,32,18,Math.PI*.07,Math.PI*.86,Math.PI*.12,Math.PI*.76);return t.scale(i,e,.16),t}function Qv(){const i=new Tt,e=new ri({color:5331042,roughness:.44,metalness:.35}),t=e.clone();t.color.setHex(2698295);const n=e.clone();n.color.setHex(11354444);const s=new Ot({color:16737323}),r=new Ot({color:16759638}),a=new Ot({color:4268330}),o=new Vn(1,12,8),c=[],l=(F,R,C,N=0)=>{const k=new Tt;return k.position.set(R,C,N),F.add(k),c.push(k),k};function u(F,R,C,N,k,B){const G=new $e(R,C);return G.castShadow=C!==s&&C!==r,G.position.set(N,k,B),F.add(G),G}function d(F,R,C,N,k,B=0,G=0,ie=0){return u(F,new Us(C,N,k,1,Math.min(C,N,k)*.22),R,B,G,ie)}function h(F,R,C,N,k,B,G,ie){const le=u(F,o,R,C,N,k);return le.scale.set(B,G,ie),le}function f(){const F=[[0,.12],[.16,.34],[.34,.44],[.55,.41],[.76,.3],[.94,.2],[1.17,.001]],R=new yu(F.map(([B,G])=>new Se(G,B)),12),C=R.getAttribute("position"),N=new ut,k=[];for(let B=0;B<C.count;B++){const G=C.getY(B),ie=Math.sin(G*5)*G*G*.29;C.setX(B,C.getX(B)+ie),C.setZ(B,C.getZ(B)+G*G*.12),N.setHex(G<.58?16761430:G<.84?16747062:16734764),k.push(N.r,N.g,N.b)}return R.setAttribute("color",new ct(k,3)),R}const m=f(),v=new Ot({vertexColors:!0,toneMapped:!1}),p=l(i,0,0);d(p,t,.79,.33,.53,0,1.08),d(p,n,1.12,.5,.65,0,1.66),d(p,e,1.18,.6,.64,0,1.84),d(p,t,.37,.43,.24,0,1.49,.29);const g=d(p,n,.24,.24,.095,0,1.64,.415);g.rotation.z=Math.PI/4;for(const F of[-1,1])d(p,s,.35,.09,.085,F*.27,1.87,.36).rotation.z=F*.34,d(p,n,.14,.21,.08,F*.26,1.23,.31);const _=l(p,0,2.09),M=l(_,0,0);u(M,m,v,0,0,0);for(const F of[-1,1]){const R=u(M,m,v,F*.24,.23,-.12);R.rotation.z=F*-.31,R.scale.set(.53,.74,.65)}const b=Jr("lancaChamas"),L=[],w=new ut,U=new ut(16765815),x=b.getAttribute("position");for(let F=0;F<x.count;F++){const R=wn.clamp(.45+x.getZ(F)*1.7-Math.abs(x.getX(F))*2.5,0,1);w.setHex(16746298).lerp(U,R),L.push(w.r,w.g,w.b)}b.setAttribute("color",new ct(L,3)),u(_,b,v,0,0,0).castShadow=!1;for(const F of[-1,1]){const R=u(_,Fa(.19,.112,1),a,F*.138,.486,.449);R.rotation.z=F*.48,R.rotation.y=F*.23}const P=Fa(.137,.065,0);u(_,P,a,0,.342,.43);const S=[-1,1].map(F=>{const R=u(p,new mu(.2,.47,4,12),e,F*.315,1.84,-.48);R.rotation.z=F*.1,d(p,n,.34,.16,.31,F*.315,1.66,-.65),d(p,s,.075,.43,.06,F*.315,1.96,-.68);const C=new cr([new z(F*.36,2.04,-.68),new z(F*.37,1.65,-.72),new z(F*.24,1.55,-.7),new z(F*.13,1.68,-.65),new z(F*.14,1.84,-.62)]);u(p,new Ds(C,10,.047,6,!1),n,0,0,0);const N=l(p,F*.7,1.97);d(N,n,.53,.3,.59,0,.05),d(N,e,.54,.27,.57,0,.12),d(N,n,.46,.064,.06,0,.062,.294).rotation.z=F*.13,d(N,n,.065,.12,.062,F*.18,.02,.296),d(N,t,.28,.37,.29,0,-.25);const k=l(N,0,-.46);h(k,t,0,0,0,.174,.18,.17),d(k,n,.41,.41,.39,0,-.21),d(k,e,.37,.36,.38,0,-.2,.04),d(k,r,.2,.07,.06,0,-.29,.24),d(k,t,.27,.2,.27,0,-.53);const B=l(p,F*.29,1.06);d(B,e,.4,.45,.42,0,-.22),d(B,n,.13,.32,.06,F*.07,-.21,.219);const G=l(B,0,-.52);return d(G,n,.38,.3,.34,0,.015,.06),d(G,e,.42,.39,.43,0,-.22),d(G,n,.24,.2,.08,0,-.19,.232),d(G,t,.15,.13,.055,0,-.19,.274),d(G,t,.45,.17,.61,0,-.45,.11),{side:F,shoulder:N,elbow:k,hip:B,knee:G}});for(const F of c)Kr(F,F.children.filter(R=>R instanceof $e));let T=0,O=0;return{root:i,animate(F,R,C,N,k,B,G){const ie=1-Math.exp(-F*13),le=(ye,J)=>wn.lerp(ye,J,ie);O=le(O,N?C:0),T+=F*(5+C*8)*O,p.position.y=le(p.position.y,Math.abs(Math.sin(T))*O*.055-k*.11),p.rotation.x=le(p.rotation.x,O*.13+k*.19),M.scale.set(1+.04*Math.cos(R*8),1+.095*Math.sin(R*10)+G*.19,1),M.rotation.z=Math.sin(R*7)*.09;for(const{side:ye,shoulder:J,elbow:_e,hip:ve,knee:X}of S){const te=Math.sin(T)*O*ye,se=Math.sign(B)===ye?Math.abs(B):G*.4;J.rotation.x=le(J.rotation.x,-te*.59-se*1.55+(N?0:-.28)),J.rotation.z=le(J.rotation.z,ye*(.17+G*.25)),_e.rotation.x=le(_e.rotation.x,-.17-te*.26-se*.4),ve.rotation.x=le(ve.rotation.x,N?te*.68-k*.31:-.55+ye*.14),X.rotation.x=le(X.rotation.x,N?Math.max(0,-te)*.65+k*.62:.72)}}}}const fa=i=>new ri({color:i,roughness:.36,metalness:.24});function ey(){const i=new Tt,e=new Tt;i.add(e);const t=fa(2391284),n=fa(8248113),s=fa(15878977),r=fa(16761144),a=fa(2569802),o=new Vm({color:1056568,roughness:.22,metalness:.16,clearcoat:.68,clearcoatRoughness:.24}),c=new Ot({color:9236479}),l=new Ot({color:3390207});function u(w,U,x,P=0){const S=new Tt;return S.position.set(U,x,P),w.add(S),S}function d(w,U,x,P=0,S=0,T=0){const O=new $e(U,x);return O.position.set(P,S,T),O.castShadow=!0,w.add(O),O}function h(w,U,x,P,S,T=0,O=0,F=0){return d(w,new Us(x,P,S,2,Math.min(x,P,S)*.23),U,T,O,F)}function f(w,U,x,P=0,S=0,T=0){return d(w,new Vn(x,12,8),U,P,S,T)}h(e,t,1.07,.78,.66,0,1.84),h(e,n,.65,.57,.22,0,1.88,.32),h(e,s,.74,.23,.55,0,1.42),h(e,r,.77,.26,.59,0,1.25),h(e,c,.21,.075,.045,0,1.91,.44);const m=u(e,0,2.51);d(m,Jr("ostronauti"),Ga(r),0,0,0),h(m,t,.15,.048,.11,0,.392,-.183).rotation.x=-.35,h(m,a,.17,.1,.053,0,-.263,-.347);for(const w of[-.05,0,.05])h(m,c,.024,.034,.015,w,-.26,-.379);d(m,Qd(.451,.307),a,0,0,.296),d(m,Qd(.416,.278),o,0,0,.331);const v=new Ot({color:11921919,transparent:!0,opacity:.28,depthWrite:!1}),p=d(m,new Vn(1,18,10),v,-.165,.153,.438);p.scale.set(.119,.028,.01),p.rotation.z=.24,p.castShadow=!1;for(const w of[-1,1])f(m,c,.064,w*.13,-.019,.493).scale.set(.89,1.19,.32),f(m,s,.13,w*.47);h(m,s,.13,.06,.38,0,.42,-.035),h(e,a,.8,.77,.29,0,1.97,-.42);const g=[-1,1].map(w=>{const U=u(e,w*.68,2.04);h(U,t,.47,.36,.57),h(U,s,.29,.16,.59,w*.08,.07),h(U,r,.25,.35,.27,0,-.22);const x=u(U,0,-.43);f(x,a,.15),h(x,w<0?n:r,.35,.37,.35,0,-.22);const P=u(x,0,-.43);h(P,a,.25,.18,.23,0,-.071);const S=u(P,0,-.13,.03);for(const B of[-.075,0,.075])h(S,t,.056,.13,.076,B,-.055);h(P,t,.077,.135,.083,-w*.12,-.08,.06);const T=u(e,w*.27,1.18);h(T,w<0?s:t,.38,.48,.39,0,-.24);const O=u(T,0,-.53);f(O,a,.16),h(O,n,.37,.42,.37,0,-.24);const F=u(O,0,-.48);h(F,t,.4,.29,.56,0,-.02,.1),h(F,r,.4,.11,.57,0,-.11,.11);const R=u(e,w*.4,1.89,-.59);d(R,new zn(.23,.23,.82,12),r),d(R,new zn(.12,.23,.35,12),t,0,.55),d(R,new zn(.23,.17,.17,12),a,0,-.46),h(R,n,.16,.24,.09,0,.05,-.22),h(R,c,.086,.041,.026,0,-.1,-.264),h(R,s,.3,.083,.068,0,.26,-.211);const C=u(R,0,-.54),N=d(C,new us(.17,.87,10),l,0,-.435),k=d(C,new us(.1,.56,10),c,0,-.28);return N.rotation.x=k.rotation.x=Math.PI,N.castShadow=k.castShadow=!1,C.visible=!1,{side:w,shoulder:U,elbow:x,wrist:P,fingers:S,hip:T,knee:O,ankle:F,exhaust:C}}),_=[];i.traverse(w=>{w instanceof Tt&&_.push(w)});for(const w of _)Kr(w,w.children.filter(U=>U instanceof $e));let M=0,b=0;function L(w,U,x,P,S,T,O,F,R=!1){const C=1-Math.exp(-w*14),N=(B,G)=>wn.lerp(B,G,C);b=N(b,P?x:0),M+=w*(5+x*7)*b;const k=Math.abs(Math.sin(M))*b*.065;e.position.y=N(e.position.y,k-O*.17+Math.sin(U*3)*.014),e.rotation.x=N(e.rotation.x,R?.38:S?.23:b*.12+O*.3),m.rotation.x=N(m.rotation.x,-e.rotation.x*.55);for(const{side:B,shoulder:G,elbow:ie,wrist:le,fingers:ye,hip:J,knee:_e,ankle:ve,exhaust:X}of g){const te=Math.sin(M)*B*b,se=B===Math.sign(F)?Math.abs(F):0;G.rotation.x=N(G.rotation.x,(P?-te*.55:S?.46:T?-.42:-.24)-se*1.35),G.rotation.z=N(G.rotation.z,B*(R?1.28:S?.59:P?.1:.39)),ie.rotation.x=N(ie.rotation.x,S?-.38:-.2-Math.abs(te)*.48-se*.34),le.rotation.x=N(le.rotation.x,S?.38:se*.2-te*.15),ye.rotation.x=N(ye.rotation.x,S||!P&&!T?0:-.5-se*.65+Math.sin(U*3)*.09),J.rotation.x=N(J.rotation.x,P?te*.6-O*.57:S?.16+B*.17:-.48+B*.16),_e.rotation.x=N(_e.rotation.x,P?Math.max(0,-te)*.82+O*.95:S?.42:.84),ve.rotation.x=N(ve.rotation.x,-J.rotation.x-_e.rotation.x+(S?.38:0)),X.visible=S,X.scale.y=1+Math.sin(U*49+B)*.16}}return{root:i,animate:L}}const Mn=i=>new ri({color:i,roughness:.43,metalness:.22}),Qs=i=>new Ot({color:i,toneMapped:!1});function bu({shoulderWidth:i=.55,hipWidth:e=.25}={}){const t=new Tt,n=[],s=new Vn(1,14,10);function r(p,g,_,M=0){const b=new Tt;return b.position.set(g,_,M),p.add(b),n.push(b),b}function a(p,g,_,M=0,b=0,L=0){const w=new $e(g,_);return w.castShadow=!_.transparent&&!(_ instanceof Ot),w.position.set(M,b,L),p.add(w),w}function o(p,g,_,M,b,L=0,w=0,U=0){return a(p,new Us(_,M,b,1,Math.min(_,M,b)*.3),g,L,w,U)}function c(p,g,_,M,b,L=0,w=0,U=0){const x=a(p,s,g,L,w,U);return x.scale.set(_,M,b),x}function l(p,g,_,M,b,L=0,w=0,U=0,x=12){return a(p,new zn(_,M,b,x),g,L,w,U)}const u=r(t,0,0),d=r(u,0,2.23),h=[-1,1].map(p=>{const g=r(u,p*i,1.93),_=r(g,0,-.41),M=r(u,p*e,1),b=r(M,0,-.47);return{side:p,shoulder:g,elbow:_,hip:M,knee:b}});let f=0,m=0;function v(){for(const p of n)Kr(p,p.children.filter(g=>g instanceof $e))}return{root:t,body:u,head:d,limbs:h,pivot:r,mesh:a,plate:o,orb:c,axle:l,finish:v,animate(p,g,_,M,b,L,w){const U=1-Math.exp(-p*14),x=(P,S)=>wn.lerp(P,S,U);m=x(m,M?_:0),f+=p*(5+_*8)*m,u.position.y=x(u.position.y,Math.abs(Math.sin(f))*m*.064-b*.12),u.rotation.x=x(u.rotation.x,m*.112+b*.25),d.rotation.z=Math.sin(g*2)*.02,d.rotation.x=x(d.rotation.x,-u.rotation.x*.48);for(const{side:P,shoulder:S,elbow:T,hip:O,knee:F}of h){const R=Math.sin(f)*m*P,C=Math.sign(L)===P?Math.abs(L):0;S.rotation.x=x(S.rotation.x,-R*.59-C*1.55-w*.65-(M?0:.22)),S.rotation.z=x(S.rotation.z,P*(.16+w*.24)),T.rotation.x=x(T.rotation.x,-.17-C*.32-Math.abs(R)*.36-w*.55),O.rotation.x=x(O.rotation.x,M?R*.68-b*.27:-.52+P*.13),F.rotation.x=x(F.rotation.x,M?Math.max(0,-R)*.75+b*.66:.72)}}}}function ty(){const i=[],e=[];for(let n=0;n<=12;n++){const s=n/12;for(let r=0;r<=20;r++){const a=r/10-1,o=.53+s*.36;if(i.push(Math.sin(a*1.77)*o,-1.76*s+.15*s*s*Math.cos(a*Math.PI*2),-(Math.cos(a*1.77)*o)*.72-.1-.19*s+.055*s*Math.cos(a*Math.PI*6)),n<12&&r<20){const c=n*21+r;e.push(c,c+1,c+21,c+1,c+22,c+21)}}}const t=new Ht;return t.setAttribute("position",new ct(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function ny(){const i=[[0,.6],[.23,.51],[.36,.22],[.39,-.04],[.24,-.16],[0,-.19],[-.24,-.16],[-.39,-.04],[-.36,.22],[-.23,.51]],e=[],t=[];for(const[s,r,a]of[[.86,.33,0],[1,.28,0],[.96,-.09,.018],[.71,-.34,.068],[0,-.43,.18]])for(const[o,c]of i)e.push(o*s,c*s+a,r);for(let s=0;s<4;s++)for(let r=0;r<i.length;r++){const a=s*10+r,o=s*10+(r+1)%10;t.push(a,o,a+10,o,o+10,a+10)}const n=new Ht;return n.setAttribute("position",new ct(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function eh(i){const e=bu(),{root:t,body:n,head:s,limbs:r,plate:a,orb:o,axle:c,mesh:l,pivot:u}=e,d=Mn(i?11847889:13682650),h=Mn(3421003),f=Mn(i?2377865:7420319);f.side=an;const m=Mn(i?14462550:11100349),v=Qs(i?5570478:8776447),p=i?5500671:14780159,g=u(n,0,1.96);l(g,ty(),f);const _=new cr(Array.from({length:25},(R,C)=>{const N=C/12-1;return new z(Math.sin(N*1.77)*.89,-1.76+.15*Math.cos(N*Math.PI*2),-Math.cos(N*1.77)*.89*.72-.295+.055*Math.cos(N*Math.PI*6))}));l(g,new Ds(_,28,.018,5,!1),m);const M=u(g,0,-.61,-.59),b=l(M,new Bn(.126,.014,6,22),m);if(b.scale.y=i?1:1.28,i)a(M,m,.017,.104,.017,0,.042,0),a(M,m,.074,.017,.017,.034,-.01,0).rotation.z=-.42;else{const R=l(M,new lr(.06),v);R.scale.y=1.7}o(n,f,.63,.16,.33,0,2.025,-.018),a(n,h,.48,.41,.41,0,1.34),a(n,d,.54,.24,.44,0,1.065);for(const R of[-1,1])a(n,d,.335,.41,.49,R*.16,1.68,.04).rotation.z=R*.25,a(n,i?m:v,.15,.027,.035,R*.16,1.74,.29).rotation.z=R*.33;c(n,m,.13,.13,.065,0,1.94,.315).rotation.x=Math.PI/2,i||o(n,v,.095,.095,.017,0,1.94,.357);const L=Mn(i?10071990:14274012),w=Mn(i?2438977:4928603);l(s,Jr(i?"senhorTempo":"magico"),Ga(L));const U=i?[-.048,-.079]:[-.032];for(const R of[-1,1])for(const C of U){const N=a(s,w,.052,.012,.013,R*.164,C,i?.322:.335);N.rotation.z=R*.4,N.rotation.y=R*.33}const x=l(s,Kv([[.045,.036,.368],[.085,.046,.406],[.129,.025,.391],[.184,.025,.354]]),L);x.position.z=.006,a(s,w,i?.118:.142,.012,.014,0,-.037,i?.354:.364).rotation.z=i?0:.07;for(const R of[-1,1]){const C=l(s,Fa(.138,.105,1),w,R*.104,.16,i?.342:.349);C.rotation.z=R*.16,C.rotation.y=R*.15;const N=l(s,Fa(.103,.056,1),v,R*.102,.164,i?.359:.366);N.rotation.z=R*.17,N.rotation.y=R*.15,a(s,w,.086,.015,.014,R*.167,.012,.326).rotation.z=-R*.59}const P=i?u(s,0,.68,.317):null;if(i){c(s,m,.66,.68,.042,0,.315,0,28),c(s,f,.61,.67,.071,0,.352,0,28),c(s,f,.011,.46,.95,0,.83,0,24);for(const[R,C,N,k]of[[0,.68,.282,.15],[-.225,.545,.24,.101],[.225,.545,.24,.101],[0,.947,.15,.089],[-.102,.826,.204,.069],[.102,.826,.204,.069],[0,1.127,.062,.049]])c(s,m,k,k,.032,R,C,N,16).rotation.x=Math.PI/2,c(s,Mn(3436451),k*.78,k*.78,.027,R,C,N+.018,16).rotation.x=Math.PI/2;P&&(a(P,v,.018,.105,.012,0,.048,.009),a(P,m,.081,.02,.012,.035,0,.012).rotation.z=-.38)}else{l(s,ny(),f);const R=new Bn(.107,.014,5,12);l(n,R,m,0,1.94,.357)}const S=u(n,0,.85),T=Qs(p);T.transparent=!0,T.depthWrite=!1,T.opacity=.68;const O=[1.1,.84].map((R,C)=>{const N=l(S,new Bn(R,.021,5,34),T,0,C*.48,0);return N.rotation.x=Math.PI*.45+C*.32,N});S.visible=!1;const F=r.map(({side:R,shoulder:C,elbow:N,hip:k,knee:B})=>{o(C,d,.208,.149,.21),c(C,d,.091,.111,.3,0,-.185),o(N,h,.11,.11,.112),c(N,d,.11,.084,.298,0,-.169),a(N,i?m:v,.04,.164,.03,R*.055,-.155,.103),a(N,h,.16,.15,.17,0,-.34,.025);for(const ie of[-.05,0,.05])a(N,d,.044,.099,.064,ie,-.414,.062);c(k,d,.139,.127,.356,0,-.192),o(B,h,.114,.105,.117),c(B,d,.126,.082,.335,0,-.212),a(B,d,.235,.13,.389,0,-.434,.081);const G=u(N,0,-.52,.09);return o(G,Qs(p),.132,.13,.132),G.visible=!1,G});return e.finish(),{root:t,animate(R,C,N,k,B,G,ie){e.animate(R,C,N,k,B,G,ie),g.rotation.x=.19+N*.27+(k?0:.24)+Math.sin(C*4)*.042,g.rotation.z=Math.sin(C*3)*(.04+N*.045),P&&(P.rotation.z=-C*.8),S.visible=ie>.03,S.rotation.y=C*2.2,S.scale.setScalar(.76+ie*.33),O[1].rotation.z=C*.75;for(const[le,ye]of F.entries())ye.visible=ie>.03,ye.scale.setScalar(ie*(.92+.12*Math.sin(C*10+le)))}}}function iy(){const i=bu({shoulderWidth:.64,hipWidth:.27}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=Mn(6136643),d=Mn(2909756),h=Mn(13938232),f=Mn(12864585),m=Mn(4751269),v=Mn(9151405),p=Mn(2700344),g=Mn(4702093),_=Qs(8516579),M=Qs(16741761),b=new us(1,1,5);function L(S,T,O,F,R,C,N=0){const k=l(S,T,O,F);k.rotation.set(N,0,C),o(k,new zn(.142,.19,.1,6),h,0,.04),o(k,b,g,0,R*.48).scale.set(.16,R,.16),o(k,b,_,0,R*.91).scale.set(.057,R*.33,.057)}function w(S,T,O){a(S,h,.98,.24,.19,0,T-.11,O),a(S,p,.43,.33,.062,0,T+.035,O+.105);for(let F=-2;F<=2;F++)a(S,v,.04,.28,.04,F*.07,T+.035,O+.145);for(const F of[-1,1])a(S,d,.245,.28,.16,F*.354,T+.055,O+.015),r(S,M,.076,.065,.027,F*.354,T+.085,O+.111)}a(t,d,1.12,.58,.68,0,1.71),a(t,u,1.16,.25,.69,0,1.98),w(t,1.71,.35),a(t,h,.59,.2,.49,0,1.1),a(t,v,.51,.42,.24,0,1.68,-.4);for(const S of[-1,1]){a(t,m,.08,.27,.06,S*.128,1.66,-.54),a(t,h,.13,.06,.06,S*.128,1.8,-.54);const T=new cr([new z(S*.2,1.72,-.55),new z(S*.28,1.4,-.52),new z(S*.16,1.32,-.51),new z(S*.09,1.51,-.55)]);o(t,new Ds(T,10,.029,6,!1),S<0?f:m),a(t,u,.23,.54,.11,S*.34,1.67,-.38).rotation.z=S*.22,L(t,S*.48,1.93,-.36,.46,S*-.54,-.37)}o(n,Jr("espinhoso"),Ga(u)),a(n,d,.337,.146,.041,0,.023,-.242),a(n,h,.21,.03,.032,0,.063,-.271),a(n,v,.7,.231,.058,0,.063,.267),a(n,p,.66,.189,.066,0,.063,.303);for(const S of[-1,1]){const T=o(n,Fa(.216,.075,1),M,S*.156,.072,.343);T.rotation.z=S*.25,T.rotation.y=S*.11,a(n,h,.19,.052,.15,S*.265,.146,.247).rotation.z=S*.17,L(n,S*.2,.285,-.06,.48,S*-.35),L(n,S*.337,.21,-.122,.43,S*-.66)}L(n,0,.295,-.095,.67,.023);function U(S,T,O,F,R){const C=l(S,T,O,F);c(C,p,R,R,.3,0,0,0,14).rotation.z=Math.PI/2,c(C,v,R*.59,R*.59,.322,0,0,0,12).rotation.z=Math.PI/2;for(let N=0;N<9;N++){const k=N*Math.PI*2/9;a(C,p,.312,.068,.126,0,Math.cos(k)*R,Math.sin(k)*R).rotation.x=k}return C}for(const{side:S,shoulder:T,elbow:O,hip:F,knee:R}of s)U(T,S*.072,0,-.09,.24),a(T,h,.26,.27,.31,0,-.21),r(O,p,.133,.132,.13),a(O,S<0?u:h,.35,.36,.39,0,-.2),a(O,v,.2,.17,.24,0,-.42,.04),a(F,f,.34,.4,.43,0,-.22),a(F,u,.14,.31,.065,S*.075,-.22,.23),r(R,m,.134,.13,.14),a(R,u,.34,.31,.42,0,-.23),a(R,h,.35,.14,.53,0,-.445,.069);const x=l(e,0,0);a(x,d,1.29,.49,1.84,0,.58),a(x,u,1.25,.3,1.68,0,.82,-.02),a(x,h,1.13,.13,.79,0,.94,.54),a(x,u,.9,.39,.79,0,1.03,-.29),a(x,p,.74,.2,.075,0,1.075,.115).rotation.x=.37;for(const S of[-1,1])a(x,f,.21,.077,.046,S*.43,.64,-.906),a(x,d,.062,.31,.55,S*.49,.98,-.39),a(x,M,.24,.052,.024,S*.17,1.075,.163).rotation.z=S*.18,L(x,S*.31,1.2,-.32,.51,S*-.36);L(x,0,1.24,-.34,.61,0),w(x,.64,.91);const P=[-1,1].flatMap(S=>[-.65,.65].map(T=>U(x,S*.68,.37,T,.34)));return x.visible=!1,i.finish(),{root:e,animate(S,T,O,F,R,C,N,k){if(t.visible=!k,x.visible=k,k){x.position.y=Math.sin(T*18)*.022;for(const B of P)B.rotation.x+=S*O*25}else i.animate(S,T,O,F,R,C,N)}}}function Bc(i,e,t){const n=[];for(let s=0;s<=t*8;s++){const r=s/(t*8),a=r*Math.PI*2*t;n.push(new z(Math.cos(a)*e,-i*r,Math.sin(a)*e))}return new Ds(new cr(n),t*8,.035,6,!1)}function sy(){const i=bu({shoulderWidth:.58,hipWidth:.24}),{root:e,body:t,head:n,limbs:s,orb:r,plate:a,mesh:o,axle:c,pivot:l}=i,u=Mn(2587572),d=Mn(15775282),h=Mn(14240834),f=Mn(11914196),m=Mn(2636624),v=Qs(8384493);a(t,u,1.02,.59,.62,0,1.68),a(t,h,.72,.24,.54,0,1.4,.02),a(t,v,.26,.18,.055,0,1.72,.32),a(t,u,.55,.26,.5,0,1.03),c(t,d,.21,.23,.13,0,1.18),a(t,d,.61,.48,.24,0,1.66,-.37),a(t,f,.27,.31,.065,0,1.64,-.5),a(t,v,.13,.062,.03,0,1.69,-.55);for(const L of[-1,1]){c(t,d,.075,.075,.037,L*.32,1.67,.32).rotation.x=Math.PI/2,a(t,m,.14,.37,.09,L*.176,1.67,-.51);const w=new cr([new z(L*.235,1.67,-.57),new z(L*.21,1.44,-.57),new z(L*.11,1.46,-.56),new z(L*.075,1.54,-.56)]);o(t,new Ds(w,8,.025,6,!1),h),a(t,v,.055,.082,.025,L*.182,1.78,-.563)}o(n,Jr("martelaca"),Ga(d)),a(n,u,.17,.19,.035,0,.218,-.329).rotation.x=.36;for(const L of[.078,.04,.002])a(n,m,.148,.013,.015,0,L,-.353);a(n,m,.67,.49,.061,0,.048,.348),a(n,f,.59,.42,.051,0,.048,.392),a(n,h,.18,.102,.33,0,.39,.099);const p=new Bn(.079,.014,7,16,Math.PI*.84);o(n,p,m,0,.003,.423).rotation.z=Math.PI*1.08,r(n,h,.035,.027,.02,0,.034,.426);for(const L of[-1,1]){r(n,m,.087,.112,.017,L*.175,.1,.42),r(n,v,.06,.083,.018,L*.175,.1,.439),r(n,Qs(15007732),.02,.026,.012,L*.175-.015,.128,.455),c(n,u,.13,.13,.11,L*.43,.09,0).rotation.z=Math.PI/2;const w=l(n,L*.29,.39,-.028);w.rotation.z=-L*.37,c(w,m,.022,.024,.18,0,.085),r(w,f,.04,.04,.04,0,.18)}const g=Bc(.36,.113,5),_=Bc(.45,.125,6),M=Bc(.18,.115,3),b=s.map(({side:L,shoulder:w,elbow:U,hip:x,knee:P})=>{r(w,h,.24,.166,.23,0,.017),o(w,g,f,0,-.075),a(U,u,.3,.39,.37,0,-.16),a(U,d,.32,.128,.38,0,-.28,.011),a(U,m,.23,.15,.23,0,-.39,.033);for(const T of[-.066,0,.066])a(U,f,.049,.1,.078,T,-.47,.075);o(x,_,f,0,-.02),o(P,M,f,0,-.01),a(P,h,.35,.11,.41,0,-.18),a(P,u,.33,.3,.4,0,-.321,.04),a(P,h,.36,.12,.53,0,-.47,.089);const S=l(U,0,-.4,.18);return S.rotation.x=Math.PI*.51,c(S,m,.046,.053,.48,0,.19),a(S,L<0?f:v,.52,.28,.28,0,.43),a(S,L<0?m:u,.18,.302,.302,0,.43),S.visible=!1,S});return i.finish(),{root:e,animate(L,w,U,x,P,S,T){i.animate(L,w,U,x,P,S,T),t.scale.y=1-P*.045;for(const O of b)O.visible=T>.035}}}function pa(i){return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.special,e.driving)}}}const ry={cabecaDura:()=>{const i=Jv();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.landing,e.punch,e.shieldSeconds)}}},lancaChamas:()=>pa(Qv()),ostronauti:()=>{const i=ey();return{root:i.root,animate(e){i.animate(e.dt,e.time,e.speed,e.grounded,e.thrust,e.rising,e.landing,e.punch||e.special,e.gliding)}}},senhorTempo:()=>pa(eh(!0)),magico:()=>pa(eh(!1)),espinhoso:()=>pa(iy()),martelaca:()=>pa(sy())};function Ks(i,e){const t=n=>Math.min(2,Math.max(0,Math.floor((n+450)/300)));return t(e)*3+t(i)}function Su(i){return{x:i===4?5:(i%3-1)*300,z:(Math.floor(i/3)-1)*300}}function th(i,e){const t=Ks(i,e),n=Su(t);return(i-n.x)**2+(e-n.z)**2<=4**2?t:-1}const ay=["Brasa","Cosmo","Pingo","Pêndulo","Facho"];function oy(i,e){const t=new Tt,n=new Tt,s=new Tt;t.add(n),n.add(s);const r=new ri({color:e,roughness:.43,metalness:.19}),a=r.clone();a.color.setHex(15063989);const o=r.clone();o.color.setHex(3098201);const c=new Ot({color:13238253}),l=new Ot({color:e});function u(m,v,p,g,_,M){const b=new $e(v,p);return b.position.set(g,_,M),m.add(b),b}function d(m,v,p,g,_,M,b,L){return u(m,new Us(p,g,_,1,Math.min(p,g,_)*.23),v,M,b,L)}const h=[1.49,1.6,1.31,1.67,1.5][i],f=[1.08,.93,.96,.8,1.15][i];s.position.set(0,h,0),d(n,r,f*.84,.74,.57,0,.72,0),d(n,o,.46,.26,.08,0,.75,.3),d(n,l,.25,.06,.04,0,.77,.36),d(s,a,f,.67,.71,0,0,0),d(s,o,f*.85,.33,.07,0,-.03,.358);for(const m of[-1,1]){const v=d(s,c,.14,.15,.045,m*.17,-.015,.402);v.rotation.z=m*(i===0?-.12:.06),d(n,o,.3,.22,.47,m*.25,.14,.08);const p=d(n,r,.24,.51,.29,m*(f*.46+.08),.77,0);p.rotation.z=m*.17}if(i===0)for(const m of[-1,1])d(s,r,.27,.34,.57,m*.37,.29,-.04).rotation.z=m*.25;else if(i===1)u(s,new zn(.046,.046,.44,8),o,0,.48,0),u(s,new Vn(.116,10,8),l,0,.75,0);else if(i===2)for(const m of[-1,1])u(s,new us(.15,.52,5),r,m*.34,.45,-.03).rotation.z=m*.31;else i===3?(u(s,new zn(.29,.29,.092,18),r,0,.3,.25).rotation.x=Math.PI/2,d(s,c,.04,.18,.032,.025,.33,.315).rotation.z=-.4):(u(s,new us(.5,.52,6),r,0,.51,0),d(s,l,.17,.1,.12,0,.65,.16));for(const m of[s,n])Kr(m,m.children.filter(v=>v instanceof $e));return{root:t,animate(m,v,p){m*m+v*v<64&&(t.rotation.y=Math.atan2(m,v)),s.rotation.z=Math.sin(p*2+i)*.055,s.position.y=h+Math.sin(p*3+i)*.025}}}const er=[{x:338,z:-26,tint:16742469,name:"Distrito Vulcânico",hint:"Siga os cristais laranja até o covil do Dragão Mecânico."},{x:265,z:270,tint:7989245,name:"Porto Espacial",hint:"Siga os cristais azuis para encontrar o Rei dos Raios."},{x:42,z:281,tint:16750805,name:"Vale dos Espinhos",hint:"Siga os cristais rosa até o Titã de Ferro."},{x:37,z:-325,tint:13410047,name:"Torre do Tempo",hint:"Siga os cristais roxos até o Devorador do Tempo."},{x:339,z:-327,tint:16769157,name:"Fortaleza",hint:"Quatro insígnias abrem o caminho da Fortaleza."}],cy=[5,8,7,1,2],wu=er.map((i,e)=>{const t=Su(cy[e]);return{x:t.x-5,z:t.z+3,line:i.hint,name:ay[e]}}),ly=15,nh=27;function uy(i,e,t){return er.findIndex((n,s)=>!t.includes(s)&&(s<4||[0,1,2,3].every(r=>t.includes(r)))&&Math.hypot(i-n.x,e-n.z)<ly)}function dy(){const i=new Tt,e=new lr(1),t=new es(8.8,9.15,38),n=er.map((s,r)=>{const a=new Tt,o=new Ot({color:s.tint,side:an}),c=new $e(t,o);c.rotation.x=-Math.PI/2,c.position.set(s.x,.047,s.z),a.add(c);const l=new is(e,o,6),u=new jt;for(let f=0;f<6;f++){const m=(f+1)/7,v=r===3||r===2?0:300,p=r===3||r===4?-300:r===0?0:300;u.makeScale(.46,1.35,.46).setPosition(wn.lerp(v,s.x,m),1.55,wn.lerp(p,s.z,m)),l.setMatrixAt(f,u)}a.add(l);const d=wu[r],h=oy(r,s.tint);return h.root.position.set(d.x,0,d.z),a.add(h.root),i.add(a),{group:a,guide:d,robot:h}});return{root:i,update(s,r,a,o=0){n.forEach(({group:c,guide:l,robot:u},d)=>{c.visible=a&&Math.hypot(s-er[d].x,r-er[d].z)<185,c.visible&&u.animate(s-l.x,r-l.z,o)})}}}const hy="Luzes da Pista",fy=8,py="No Porto Espacial, atravesse os três anéis na ordem em que eles brilham. Pule e toque no foguete de novo no ar. Pouse entre os anéis para recarregar o jato.",my=100,gy=[{x:314,y:3.7,z:298},{x:314,y:3.7,z:282},{x:314,y:3.7,z:266}],bn={title:hy,region:fy,instructions:py,reward:my,rings:gy};function xy(i,e,t){const n=e.z-i.z;if(n===0)return!1;const s=(t.z-i.z)/n;if(s<=0||s>1)return!1;const r=i.x+(e.x-i.x)*s-t.x,a=i.y+(e.y-i.y)*s+1.25-t.y;return r*r+a*a<=2.05**2}function _y(){const i=new Tt,e=new ri({color:4809588,roughness:.45}),t=new Ot({color:16763730}),n=new Ot({color:4519877}),s=new Bn(2.3,.14,8,42),r=new $e(new Ui(7,49),new Bi({color:4282728}));r.rotation.x=-Math.PI/2,r.position.set(314,.013,282),i.add(r);const a=new Vn(.15,7,5),o=new is(a,n,24),c=new jt;for(let d=0;d<24;d++)o.setMatrixAt(d,c.makeTranslation(d%2?317.3:310.7,.18,302-Math.floor(d/2)*3.6));i.add(o);const l=bn.rings.map(({x:d,y:h,z:f})=>{const m=new $e(s,e);return m.position.set(d,h,f),i.add(m),m});function u(d,h,f){i.visible=f,f&&(o.visible=d===l.length,l.forEach((m,v)=>{m.material=v<d?n:v===d?t:e,m.scale.setScalar(v===d?1+.025*Math.sin(h*5):1)}))}return{root:i,update:u}}const vy=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),yy=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),ih=i=>{const e=yy(i);return e.charAt(0).toUpperCase()+e.slice(1)},Pf=(...i)=>i.filter((e,t,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===t).join(" ").trim(),My=i=>{for(const e in i)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var by={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Sy=et.forwardRef(({color:i="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:n,className:s="",children:r,iconNode:a,...o},c)=>et.createElement("svg",{ref:c,...by,width:e,height:e,stroke:i,strokeWidth:n?Number(t)*24/Number(e):t,className:Pf("lucide",s),...!r&&!My(o)&&{"aria-hidden":"true"},...o},[...a.map(([l,u])=>et.createElement(l,u)),...Array.isArray(r)?r:[r]]));const Lt=(i,e)=>{const t=et.forwardRef(({className:n,...s},r)=>et.createElement(Sy,{ref:r,iconNode:e,className:Pf(`lucide-${vy(ih(i))}`,`lucide-${i}`,n),...s}));return t.displayName=ih(i),t};const wy=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Ey=Lt("arrow-up",wy);const Ty=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],Ay=Lt("atom",Ty);const Cy=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",key:"1ol0lm"}],["path",{d:"M8 10h8",key:"c7uz4u"}],["path",{d:"M8 18h8",key:"1no2b1"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6",key:"1fr6do"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",key:"donm21"}]],Ry=Lt("backpack",Cy);const Py=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],sh=Lt("bot",Py);const Iy=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],Ly=Lt("building-2",Iy);const Ny=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Dy=Lt("check",Ny);const Uy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Fy=Lt("circle-alert",Uy);const Oy=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],ky=Lt("clock",Oy);const zy=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],By=Lt("coins",zy);const Vy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a7 7 0 1 0 10 10",key:"1yuj32"}]],Gy=Lt("eclipse",Vy);const Hy=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],rh=Lt("flame",Hy);const Wy=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6",key:"b3dvk1"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",key:"7w4byz"}],["path",{d:"M2 9h20",key:"16fsjt"}]],jy=Lt("gem",Wy);const Xy=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9",key:"1hayfq"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"15ts47"}]],qy=Lt("hammer",Xy);const Zy=[["path",{d:"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0",key:"1ff7rl"}],["path",{d:"M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5",key:"1xmd21"}],["path",{d:"M9 5A2 2 0 1 0 5 5V10",key:"f3wfjw"}],["path",{d:"M9 7V4A2 2 0 1 1 13 4V7.268",key:"eaoucv"}]],Yy=Lt("hand-fist",Zy);const $y=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],Jy=Lt("leaf",$y);const Ky=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Qy=Lt("lock",Ky);const e2=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],t2=Lt("map",e2);const n2=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],i2=Lt("message-circle",n2);const s2=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],r2=Lt("mountain",s2);const a2=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],o2=Lt("orbit",a2);const c2=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],l2=Lt("pause",c2);const u2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],d2=Lt("play",u2);const h2=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],f2=Lt("rocket",h2);const p2=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],m2=Lt("save",p2);const g2=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],x2=Lt("settings",g2);const _2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],v2=Lt("shield",_2);const y2=[["path",{d:"m12.5 17-.5-1-.5 1h1z",key:"3me087"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]],M2=Lt("skull",y2);const b2=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],ah=Lt("sparkles",b2);const S2=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],w2=Lt("star",S2);const E2=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],T2=Lt("swords",E2);const A2=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],C2=Lt("trash-2",A2);const R2=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],P2=Lt("trending-down",R2);const I2=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],L2=Lt("trophy",I2);const N2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],D2=Lt("volume-2",N2);const U2=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],F2=Lt("wind",U2);const O2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],k2=Lt("x",O2);const z2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],B2=Lt("zap",z2),V2={backpack:Ry,bot:sh,robot:sh,city:Ly,check:Dy,warning:Fy,clock:ky,coins:By,swirl:Gy,impact:Ay,flame:rh,gem:jy,fist:Yy,hammer:qy,lock:Qy,map:t2,speech:i2,mountain:r2,orbit:o2,pause:l2,play:d2,rocket:f2,save:m2,settings:x2,shield:v2,skull:M2,dragon:rh,sparkles:ah,star:w2,swords:T2,trash:C2,defeat:P2,trophy:L2,wind:F2,close:k2,bolt:B2,volume:D2,leaf:Jy,up:Ey,comet:ah};function it({name:i,size:e="1em"}){const t=V2[i];return E.jsx(t,{"aria-hidden":"true",focusable:"false",width:e,height:e,className:"game-icon"})}const G2="O Relógio Perdido",H2="Tico",W2="Ei! Três engrenagens escaparam do relógio. Siga o brilho dourado e traga as três para mim!",j2="Siga o brilho dourado para encontrar as engrenagens.",X2="Você encontrou todas! O relógio vai voltar a girar. Abra o baú ao meu lado!",q2="Obrigado! Agora o relógio da Torre tem todas as suas engrenagens.",Z2=80,Y2={x:5,z:-307},$2={x:8,z:-308},J2=[{x:10,z:-292},{x:-8,z:-310},{x:15,z:-317}],rn={title:G2,npc:H2,offer:W2,collect:j2,turnIn:X2,done:q2,reward:Z2,guide:Y2,chest:$2,gears:J2};function If(i){const e=(t,n,s,r,a)=>({icon:t,title:n,goal:s,voice:r,region:a});if(i.stage!=="lit"){const t={arrival:"Fale com a Lumi",cell:"Use o jato para pegar a célula",return:"Leve a célula até a Lumi"}[i.stage];return e("bolt","Praça do Farol",t,t,null)}if(i.tower.stage!=="done"){const t={offer:"Encontre o Tico na Torre",collect:"Engrenagens "+i.tower.gears.length+"/"+rn.gears.length,turnIn:"Entregue as engrenagens ao Tico",chest:"Abra o baú do Tico"}[i.tower.stage];return e("clock",rn.title,t,i.tower.stage==="collect"?rn.collect:t,1)}if(i.portRings<bn.rings.length){const t=i.explored.includes(String(bn.region))?"Anéis "+i.portRings+"/"+bn.rings.length:"Vá ao Porto Espacial";return e("rocket",bn.title,t,bn.instructions,bn.region)}return e("check",bn.title,"Pista acesa!","A pista está acesa. Você pode continuar explorando o mapa.",null)}function K2({world:i,onClose:e,onVoice:t,onPin:n}){const s=et.useRef(null);et.useEffect(()=>{s.current?.showModal()},[]);const r=If(i);return E.jsxs("dialog",{ref:s,className:"mission-journal","aria-label":"Diário de Missões",onCancel:a=>{a.preventDefault(),e()},onKeyDown:a=>a.stopPropagation(),onKeyUp:a=>a.stopPropagation(),children:[E.jsx("button",{className:"game-toolbar-button journal-close",autoFocus:!0,onClick:e,"aria-label":"Fechar diário",children:E.jsx(it,{name:"close",size:22})}),E.jsx("h2",{children:"Diário de Missões"}),E.jsxs("strong",{children:[E.jsx(it,{name:r.icon,size:26})," ",r.title]}),E.jsx("p",{children:r.goal}),E.jsxs("div",{className:"journal-actions",children:[E.jsxs("button",{className:"game-toolbar-button",onClick:()=>t(r.goal+". "+r.voice),children:[E.jsx(it,{name:"volume",size:24})," Ouvir"]}),r.region!==null&&E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{n(r.region),e()},children:[E.jsx(it,{name:"map",size:24})," Marcar destino"]})]})]})}function Q2(i,e){if(i.stage!=="collect"||i.gears.includes(e)||!rn.gears[e])return i;const t=[...i.gears,e];return{gears:t,stage:t.length===rn.gears.length?"turnIn":"collect"}}function eM(i,e){if(e==="guide"&&(i.stage==="offer"||i.stage==="turnIn")){const t=i.stage==="offer"?"collect":"chest";return{progress:{...i,stage:t},coins:0}}return e==="chest"&&i.stage==="chest"?{progress:{...i,stage:"done"},coins:rn.reward}:{progress:i,coins:0}}function tM(){const i=new Tt,e=new ri({color:16496453,metalness:.3,roughness:.44}),t=new ri({color:7098776,roughness:.55}),n=new Ot({color:11926776}),s=new Ot({color:16765792}),r=new Ti(1,1,1),a=new Vn(1,14,9);function o(g,_,M,b,L,w,U,x,P){const S=new $e(_,M);return S.position.set(b,L,w),S.scale.set(U,x,P),g.add(S),S}const c=new Tt;c.position.set(rn.guide.x,0,rn.guide.z),i.add(c),o(c,a,t,0,.8,0,.6,.68,.43),o(c,a,e,0,1.64,0,.64,.52,.5);for(const g of[-.23,.23])o(c,r,t,g,.17,.1,.3,.28,.52),o(c,a,n,g,1.68,.467,.095,.12,.04);const l=o(c,new lr(1),s,0,2.48,0,.2,.31,.2),u=new Tt,d=new Tt;u.position.set(rn.chest.x,0,rn.chest.z),i.add(u),o(u,r,t,0,.36,0,1.36,.72,.83),d.position.set(0,.7,-.41),u.add(d),o(d,r,e,0,.15,.41,1.44,.32,.86),o(u,r,e,0,.53,.43,.22,.27,.08);const h=new zr;for(let g=0;g<40;g++){const _=g*Math.PI/20,M=g%4<2?.52:.42,b=Math.cos(_)*M,L=Math.sin(_)*M;g===0?h.moveTo(b,L):h.lineTo(b,L)}h.closePath();const f=new Bl;f.absarc(0,0,.2,0,Math.PI*2,!0),h.holes.push(f);const m=new vu(h,{depth:.16,bevelEnabled:!1,curveSegments:8}),v=rn.gears.map(({x:g,z:_})=>o(i,m,e,g,1.05,_,1.25,1.25,1.25));function p(g,_,M){i.visible=M,M&&(l.visible=g.stage==="offer"||g.stage==="turnIn"||g.stage==="chest",l.rotation.y=_*1.6,l.position.y=2.5+Math.sin(_*4)*.18,u.visible=g.stage==="chest"||g.stage==="done",d.rotation.x=g.stage==="done"?-1.15:0,v.forEach((b,L)=>{b.visible=g.stage==="collect"&&!g.gears.includes(L),b.rotation.y=_*1.5,b.position.y=1.08+Math.sin(_*3+L)*.16}))}return{root:i,update:p}}function Ro(i){return i>=-15?4+.9*(i+15)/7:i>=-35?6-(i+35)*.1:6+(-35-i)*8/35}function Lf(i){return .018+.48*Math.sin(Math.PI*wn.clamp((-9-i)/37,0,1))**2}function nM(i,e){return e<=-9&&e>=-46&&Math.abs(i-Ro(e))<=2.05?Lf(e):0}function iM(){const i=new Tt,e=[],t=[],n=[];for(let f=0;f<=96;f++){const m=Math.PI*2*f/96,v=Math.cos(m),p=Math.sin(m),g=1+.04*Math.cos(3*m);if(e.push(7.7*v,.042,12.3*p,33*v*g,.042,-8+36*p*g),t.push(f/96,0,f/96,1),f<96){const _=f*2;n.push(_,_+2,_+1,_+1,_+2,_+3)}}const s=new Ht;s.setAttribute("position",new ct(e,3)),s.setAttribute("uv",new ct(t,2)),s.setIndex(n);const r={value:0},a=new mi({uniforms:{uTime:r},side:an,vertexShader:`varying vec3 vWorld;
      varying float vShore;
      void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz; vShore=uv.y;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:`uniform float uTime;
      varying vec3 vWorld; varying float vShore;
      void main(){
        vec2 p=vWorld.xz;
        float a=sin(p.x*1.4+p.y*2.25+uTime*0.85+0.48*sin(p.y*0.72));
        float b=sin(p.y*3.12-p.x*0.69-uTime*1.06+0.9*sin(p.x*0.47));
        float shore=min(vShore,1.-vShore);
        vec3 col=mix(vec3(0.27,0.83,0.71),vec3(0.015,0.40,0.46),smoothstep(0.,0.27,shore));
        float fade=1.-smoothstep(30.,130.,distance(cameraPosition,vWorld));
        col+=vec3(0.04,0.09,0.095)*(0.5+0.5*a*b);
        col+=vec3(0.36,0.39,0.30)*smoothstep(1.36,1.94,a+b)*fade;
        col+=vec3(0.16,0.19,0.14)*(1.-smoothstep(0.002,0.013,abs(shore-0.012-0.004*a)));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});i.add(new $e(s,a));const o=new Ti(1,1,1),c=new Bi({color:16777215}),l=[],u=new xn;function d(f,m,v,p,g,_,M,b=0){u.position.set(f,m,v),u.scale.set(p,g,_),u.rotation.set(0,b,0),u.updateMatrix(),l.push({matrix:u.matrix.clone(),color:new ut(M)})}for(let f=0;f<74;f++){const m=-9.25-f*.5,v=Ro(m),p=Lf(m),g=Math.atan2(Ro(m+.25)-Ro(m-.25),.5);d(v,p-.065,m,4.1,.13,.505,f%4===0?14733228:15260867,g);for(const _ of[-1,1])d(v+_*1.87,p+.013,m,.095,.035,.51,7253936,g),f%6===0&&d(v+_*1.68,p+.026,m,.13,.048,.33,16769954,g);if(f%10===6)for(const _ of[-1,1])d(v+_*.24,p+.025,m,.16,.04,.77,16764245,g+_*.72)}const h=new is(o,c,l.length);return l.forEach(({matrix:f,color:m},v)=>{h.setMatrixAt(v,f),h.setColorAt(v,m)}),h.receiveShadow=!0,i.add(h),{root:i,update(f){r.value=f}}}function sM(){const i=document.createElement("canvas");i.width=1024,i.height=512;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(const[s,r]of[[0,"#4aabc8"],[.32,"#91ccdb"],[.48,"#d7e9df"],[.56,"#ecedcf"],[1,"#b6ded2"]])t.addColorStop(s,r);e.fillStyle=t,e.fillRect(0,0,1024,512);for(let s=0;s<16;s++){const r=(s*237+72)%1024,a=161+28*Math.sin(s*1.8);for(let o=0;o<10;o++){const c=r+(o-5)*5,l=a-12*Math.sin(o*Math.PI/10),u=8+4*Math.sin(s+o);for(const d of[-1024,0,1024]){e.save(),e.translate(c+d,l),e.scale(1.65,.82);const h=e.createRadialGradient(0,0,0,0,0,u);h.addColorStop(0,"rgba(255,251,232,0.76)"),h.addColorStop(.7,"rgba(254,252,239,0.58)"),h.addColorStop(1,"rgba(255,255,250,0)"),e.fillStyle=h,e.fillRect(-u,-u,2*u,2*u),e.restore()}}}for(let s=0;s<3;s++){const r=253+s*4,a=27-s*5,o=e.createLinearGradient(0,r-a,0,r+6);o.addColorStop(0,["#a1c5c5","#91b8b7","#87afac"][s]),o.addColorStop(1,"#cbddd2"),e.fillStyle=o,e.beginPath(),e.moveTo(0,512);for(let c=0;c<=1024;c++){const l=c/1024*Math.PI*2,u=Math.abs(Math.sin(4*l+s)+.32*Math.sin(11*l+2*s)+.17*Math.cos(19*l)+.05*Math.sin(57*l));e.lineTo(c,r-a*u)}e.lineTo(1024,512),e.closePath(),e.fill()}const n=new Yr(i);return n.colorSpace=Pn,n.wrapS=Is,n}const Fi=["Noroeste","Torre do Tempo","Fortaleza","Território Selvagem","Cidade Central","Distrito Vulcânico","Sudoeste","Vale dos Espinhos","Porto Espacial"],rM=["#42717b","#806d99","#756481","#427566","#407c87","#966553","#567b72","#657a4e","#486a8c"],oh=["#a5dddc","#f4d38d","#d6baff","#abe6b4","#a7eeeb","#ffb17e","#c0dbb9","#cdf289","#b4e4ff"],Nf=[E.jsx("path",{d:"m4 21 6-12 4 6 3-9 6 15Zm4-8 2 1 2-1"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M8 23h10l-1-13H9Zm-1-13 6-8 6 8ZM6 23h14"}),E.jsx("circle",{cx:"13",cy:"13",r:"3.4"}),E.jsx("path",{d:"M13 11v2l1.5.8"})]}),E.jsx("path",{d:"M3 7h3v3h3V7h3v5h3V7h3v3h3V7h2v15h-8v-5h-4v5H3Z"}),E.jsx("path",{d:"m8 5-5 7h3l-4 6h5v4h2v-4h5l-4-6h3Zm9-3-5 8h3l-3 5h4v7h2v-7h5l-4-5h3Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"m9 21 2-12h5l2 12ZM8 9l5-5 6 5ZM7 22h13"}),E.jsx("path",{d:"M5 7 1 5m4 6-4 1m20-5 4-2m-4 6 4 1"})]}),E.jsx("path",{d:"m2 22 8-14h6l8 14ZM8 12l4 2 3-3 3 3M12 5l-1-3m5 3 2-3"}),E.jsx("path",{d:"M2 18q5-7 10-1t12 0M3 22q5-6 10-1t10-1M6 13l4-9 6 10"}),E.jsx("path",{d:"M11 22v-8H8q-5 0-5-5V6h3v3q0 2 2 2h3V5a2 2 0 0 1 4 0v8h2q2 0 2-2V8h3v4q0 5-5 5h-2v5Z"}),E.jsxs(E.Fragment,{children:[E.jsx("path",{d:"M9 17q0-10 9-14 3 9-4 16Zm0-6-5 4 4 2m8-2 2 2-4 5-1-3M8 20l-3 3"}),E.jsx("circle",{cx:"14.8",cy:"10",r:"1.8"})]})];function Vc(i){return{x:i%3*100+50,y:Math.floor(i/3)*100+50}}function Go(i){return Math.max(3,Math.min(297,(i+450)/3))}function ch({x:i,z:e,visited:t,pin:n,compact:s}){const r=et.useId(),a={x:Go(i),y:Go(e)},o=Vc(n);return E.jsxs("svg",{viewBox:"0 0 300 300","aria-hidden":"true",focusable:"false",children:[E.jsx("defs",{children:E.jsx("pattern",{id:r,patternUnits:"userSpaceOnUse",width:"14",height:"14",children:E.jsx("path",{d:"m-3 11 14-14m-8 20L17 3",stroke:"#9fb5bf",opacity:".11",fill:"none",strokeWidth:"2"})})}),Fi.map((c,l)=>{const u=Vc(l),d=t.includes(String(l));return E.jsxs("g",{transform:`translate(${u.x-50} ${u.y-50})`,children:[E.jsx("rect",{width:"100",height:"100",fill:d?rM[l]:"#314953",stroke:"#183644",strokeWidth:"2"}),d?E.jsx("g",{fill:"none",stroke:oh[l],opacity:".32",strokeWidth:"1.6",children:E.jsx("path",{d:"M-2 30Q15 29 17 18T37 0M0 40Q21 37 25 21T44 0M67 100Q69 84 80 82T100 63M78 100Q78 92 88 90T100 82"})}):E.jsx("rect",{width:"100",height:"100",fill:`url(#${r})`})]},c)}),E.jsx("path",{d:"M150 148Q159 133 157 120L157 83Q156 65 150 50",stroke:"#f4d484",opacity:".8",strokeWidth:s?4:2.5,fill:"none",strokeDasharray:"4 4"}),Fi.map((c,l)=>{const u=Vc(l),d=t.includes(String(l)),h=n===l;if(s&&!h&&!d)return null;const f=s?1.58:1.32;return E.jsxs("g",{transform:`translate(${u.x} ${u.y})`,children:[h&&E.jsx("rect",{x:"-24",y:"-24",width:"48",height:"48",rx:"12",fill:"#172f40",stroke:"#ffda72",strokeWidth:s?6:3}),E.jsx("g",{transform:`scale(${f}) translate(-13 -13)`,stroke:h?"#ffda72":d?oh[l]:"#a6b5b8",strokeWidth:"1.8",fill:"#243e4b",strokeLinejoin:"round",strokeLinecap:"round",children:Nf[l]})]},c)}),Math.hypot(a.x-o.x,a.y-o.y)>27&&E.jsx("path",{d:`M${a.x} ${a.y} L${o.x} ${o.y}`,fill:"none",stroke:"#ffe897",strokeWidth:s?4:2,strokeDasharray:"3 7",opacity:".85"}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?12:6,fill:"#1ddbd3",stroke:"#092f41",strokeWidth:s?7:4}),E.jsx("circle",{cx:a.x,cy:a.y,r:s?10:5,fill:"#20e0d8",stroke:"#fff",strokeWidth:s?3:2})]})}function aM({x:i,z:e,visited:t,pin:n,onPin:s,open:r,onOpen:a}){const o=et.useRef(null),c=et.useRef(null),l=Math.min(8,Math.floor(Go(i)/100)+3*Math.floor(Go(e)/100)),u=n>=0&&n<Fi.length?n:4;return et.useEffect(()=>{const d=o.current;r&&d&&!d.open&&d.showModal(),!r&&d?.open&&(d.close(),c.current?.focus({preventScroll:!0}))},[r]),E.jsxs(E.Fragment,{children:[E.jsx("button",{className:"adventure-mini",ref:c,"aria-label":"Abrir mapa da aventura",onClick:()=>a(!0),children:E.jsx(ch,{x:i,z:e,visited:t,pin:u,compact:!0})}),E.jsx("dialog",{className:"adventure-atlas",ref:o,"aria-label":"Mapa da aventura",onCancel:d=>{d.preventDefault(),a(!1)},onKeyDown:d=>d.stopPropagation(),onKeyUp:d=>d.stopPropagation(),children:r&&E.jsxs("div",{className:"adventure-atlas-inner",children:[E.jsxs("div",{className:"adventure-chart",children:[E.jsx(ch,{x:i,z:e,visited:t,pin:u,compact:!1}),E.jsx("div",{className:"adventure-targets",children:Fi.map((d,h)=>E.jsx("button",{"aria-pressed":h===u,"aria-label":`Marcar ${d}`,onClick:()=>s(h)},d))})]}),E.jsxs("section",{className:"adventure-map-key",children:[E.jsx("button",{className:"adventure-close",autoFocus:!0,"aria-label":"Fechar mapa",onClick:()=>a(!1),children:E.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:E.jsx("path",{d:"m6 6 12 12M6 18 18 6"})})}),E.jsx("h2",{children:"Mapa"}),E.jsxs("p",{children:[E.jsx("i",{className:"adventure-player-dot"})," ",Fi[l]]}),E.jsxs("div",{className:"adventure-destination","aria-live":"polite",children:[E.jsx("small",{children:"Destino"}),E.jsx("svg",{viewBox:"0 0 26 26","aria-hidden":"true",children:Nf[u]}),E.jsx("strong",{children:Fi[u]})]}),E.jsx("button",{className:"adventure-back",onClick:()=>a(!1),children:"Voltar ao jogo"})]})]})})]})}const Eu=300,oM=450,Ii=5,cM=[10009014,11580549,10062247,6395777,9750167,10251353,13612162,11903855,7776699],lh=[10475452,16764007,11773166,9558178,8315608,16748628,15908495,13035135,8708095],uh=i=>Math.max(0,Math.min(2,Math.floor((i+oM)/Eu))),dh=i=>(i-1)*Eu,Gc=i=>{const e=[[-300,0],[-235,0],[-190,-12],[-150,-6],[-110,12],[-70,14],[-35,6],[-15,4],[-8,4.9],[-4,6],[0,5]];for(let t=1;t<e.length;t++){const[n,s]=e[t-1],[r,a]=e[t];if(i<=r)return wn.lerp(s,a,wn.clamp((i-n)/(r-n),0,1))}return 5};function va(i,e){const t=wn.clamp(1-(Math.abs(i-10)-12)/30,0,1),n=wn.clamp((-e-55)/40,0,1),s=wn.clamp((e+135)/23,0,1);return t*Math.min(n,s)*11}function di(i,e){const t=Math.floor(i/Ii)*Ii,n=Math.floor(e/Ii)*Ii,s=(i-t)/Ii,r=(e-n)/Ii,a=va(t,n),o=va(t+Ii,n),c=va(t,n+Ii),l=va(t+Ii,n+Ii);return s+r<=1?a+(o-a)*s+(c-a)*r:l+(c-l)*(1-s)+(o-l)*(1-r)}function lM(){const i=[],e=[],t=r=>new z(r,.3*Math.sin(r*Math.PI)-.19*r*r,0);function n(r,a,o,c){for(const l of[r,a,o])i.push(l.x,l.y,l.z),e.push(c,c,c)}for(let r=0;r<8;r++){const a=r/8,o=(r+1)/8,c=t(a),l=t(o),u=.23*Math.sin(Math.PI*(a*.88+.065));for(const d of[-1,1]){const h=new z(a+.18,c.y-u*.5,d*u),f=new z(a+.035,c.y-.018,d*.032);n(c,f,l,.92),n(f,h,l,d===1?.86:.99)}}const s=new Ht;return s.setAttribute("position",new ct(i,3)),s.setAttribute("color",new ct(e,3)),s.computeVertexNormals(),s}function uM(){const i=new Tt;i.name="Continente";const e=[],t=new Map,n=Array.from({length:9},(S,T)=>({x:dh(T%3),z:dh(Math.floor(T/3))})),s={box:new Ti(1,1,1),drum:new zn(1,1,1,24),dome:new Vn(1,18,6,0,Math.PI*2,0,Math.PI/2),arch:new Bn(1,.115,6,16,Math.PI),rib:new Bn(1,.019,4,16,Math.PI),frond:lM(),roof:new us(1,1,8),leaf:new Ko(1,0),ring:new Bn(1,.065,5,32),rock:new gu(1,0)},r=new Bi({color:16777215}),a=new Ot({color:16777215}),o=s.dome.getAttribute("normal"),c=new Float32Array(o.count*3);for(let S=0;S<o.count;S++){const T=o.getY(S),O=Math.atan2(o.getZ(S),o.getX(S)),F=Math.pow(Math.max(0,Math.cos(O*3-.5)),7),R=.6+T*.31+F*.24;c.set([R*.9,R,.86+.14*T],S*3)}s.dome.setAttribute("color",new kn(c,3));const l=new Gr({color:16777215,vertexColors:!0,shininess:78,specular:10144736}),u=new Bi({vertexColors:!0,side:an}),d=new Bi({vertexColors:!0}),h=new xn,f=new ut;function m(S){const T=new Map;function O(R,C,N,k,B,G,ie,le,ye=0,J=0,_e=0,ve=!1){const X=R+ve;let te=T.get(X);te||(te={shape:R,light:ve,matrices:[],colors:[]},T.set(X,te)),h.position.set(N,k,B),h.rotation.set(ye,J,_e),h.scale.set(G,ie,le),h.updateMatrix(),te.matrices.push(h.matrix.clone()),te.colors.push(C)}function F(){for(const{shape:R,light:C,matrices:N,colors:k}of T.values()){const B=R==="frond"?u:R==="dome"?l:C?a:r,G=new is(s[R],B,N.length);N.forEach((ie,le)=>{G.setMatrixAt(le,ie),G.setColorAt(le,f.setHex(k[le]))}),G.computeBoundingSphere(),G.receiveShadow=!C,S.add(G)}}return{add:O,finish:F}}const v=m(i);for(let S=0;S<9;S++){const{x:T,z:O}=n[S],F=lh[S],R=O-32;if(S!==4)if(S===1){v.add("drum",4739447,T,4,R,11,8,11),v.add("drum",14997688,T,26,R,7.5,36,7.5);for(let C=0;C<8;C++){const N=C*Math.PI/4;v.add("box",5471889,T+7.27*Math.sin(N),26,R+7.27*Math.cos(N),2.35,28,.55,0,N),v.add("box",16179116,T+7.6*Math.sin(N+.25),26,R+7.6*Math.cos(N+.25),.6,30,.5,0,N+.25)}for(const C of[9,18,32,43])v.add("drum",F,T,C,R,8.4,1.25,8.4);v.add("drum",5459319,T,49,R,9.3,12,9.3),v.add("drum",15588281,T,55.2,R,10.2,1.8,10.2),v.add("dome",6332096,T,55.9,R,8.7,10.7,8.7);for(let C=0;C<4;C++)v.add("rib",15055976,T,55.9,R,8.71,10.73,2.4,0,C*Math.PI/4);v.add("roof",14134884,T,68.2,R,2.3,4.9,2.3),v.add("leaf",F,T,71.6,R,1.9,3.4,1.9,0,0,0,!0);for(const C of[-1,1]){const N=R+C*9.35;v.add("drum",F,T,49,N,5.9,.65,5.9,Math.PI/2),v.add("drum",2440023,T,49,N+C*.38,5.35,.12,5.35,Math.PI/2);for(let k=0;k<12;k++){const B=k*Math.PI/6;v.add("box",F,T+Math.sin(B)*4.5,49+Math.cos(B)*4.5,N+C*.53,.28,.8,.15,0,0,-B,!0)}v.add("drum",16572305,T,49,N+C*.95,.53,.3,.53,Math.PI/2)}}else if(S===5){v.add("roof",6309201,T,17,R,24,34,24),v.add("drum",5780560,T,27,R,8,4,8),v.add("drum",16740382,T,29.2,R,6,.55,6,0,0,0,!0);for(const C of[-1,1])v.add("box",16751401,T+C*6,13,R+7,.72,24,.74,C*.34,0,C*.32,!0),v.add("rock",10966860,T+C*12,4.1,R+10,4,4,4,0,C,0)}else if(S===8){v.add("drum",16245693,T,21,R,4.5,34,4.5),v.add("dome",5748952,T,38,R,4.5,9,4.5),v.add("drum",2654110,T,14,R,4.57,4,4.57);for(const C of[-1,1])v.add("roof",4424608,T+C*4.1,8.5,R,2.7,13,2.7);v.add("drum",4481655,T,.4,R,9,.8,9)}else if(S===2){for(const C of[-1,1])v.add("drum",5656946,T+C*10,15,R,5,30,5),v.add("dome",10256819,T+C*10,30,R,5,7,5),v.add("box",15318926,T+C*10,15,R+4.85,.85,17,.2,0,0,0,!0);v.add("arch",8549271,T,13,R,6,8,2),v.add("box",6444151,T,4,R,18,8,6)}else if(S===3){v.add("drum",7822407,T,14,R,3.2,28,3.2);for(const[C,N,k,B]of[[0,31,0,15],[-8,26,1,9],[9,26,-2,10],[2,23,4,7]])v.add("leaf",3902312,T+C,N,R+k,B,B*.61,B,0,C,0)}else if(S===7)for(const[C,N,k]of[[0,27,0],[-9,18,-.22],[8,22,.3]])v.add("rock",6905969,T+C,2,R,5,2.4,5),v.add("leaf",12809400,T+C,N*.52,R,3.2,N*.53,3.2,0,0,k);else for(const C of[-1,0,1]){const N=C===0?32:20,k=S===0?8829366:14071936;v.add("rock",k,T+C*7,N/2,R+Math.abs(C)*4,5,N/2,5),S===0&&v.add("rock",13562344,T+C*7,N*.83,R+Math.abs(C)*4,2.8,N*.17,3)}}v.add("box",9153930,0,-.48,0,900,.7,900),v.finish();const p=new is(s.box,a,4);p.name="Ponteiros da Torre",i.add(p);let g=-1;function _(S){const T=Math.floor(S*12);if(T!==g){g=T;for(let O=0;O<4;O++){const F=O<2?1:-1,R=O%2===0,C=F*((R?.91:-.85)+T*(R?.005:42e-5)),N=R?4.15:3.05;h.position.set(Math.sin(C)*N/2,49+Math.cos(C)*N/2,-332+F*(R?10.19:10.08)),h.rotation.set(0,0,-C),h.scale.set(R?.39:.55,N,.15),h.updateMatrix(),p.setMatrixAt(O,h.matrix)}p.instanceMatrix.needsUpdate=!0}}for(let S=0;S<4;S++)p.setColorAt(S,f.setHex(S%2===0?16772244:16758902));_(0),p.boundingSphere=new or(new z(0,49,-332),13);function M(S){const T=new Tt,O=[],{x:F,z:R}=n[S],C=m(T),N=(ge,re,be,Me,W)=>O.push({x:ge,z:re,radius:be,bottom:Me,top:W}),B=S===4?60:2,G=Eu/B,ie=[],le=[],ye=[];for(let ge=0;ge<=B;ge++)for(let re=0;re<=B;re++){const be=F-150+re*G,Me=R-150+ge*G;if(ie.push(be,va(be,Me)-.006,Me),f.setHex(cM[S]).multiplyScalar(.96+.035*Math.cos(be*.045)*Math.sin(Me*.042)),le.push(f.r,f.g,f.b),re<B&&ge<B){const W=ge*(B+1)+re;ye.push(W,W+B+1,W+1,W+1,W+B+1,W+B+2)}}const J=new Ht;J.setAttribute("position",new ct(ie,3)),J.setAttribute("color",new ct(le,3)),J.setIndex(ye),J.computeVertexNormals();const _e=new $e(J,d);_e.receiveShadow=!0,T.add(_e);const ve=lh[S],X=S===1||S===4,te=S===4?5:F,se=di(te,R);C.add("drum",2247776,te,se+.018,R,2.2,.035,2.2),C.add("ring",ve,te,se+.22,R,1.68,1.68,1.68,Math.PI/2,0,0,!0);for(let ge=-142;ge<=142;ge+=12){const re=R+ge,be=X&&re<=0&&re>=-300?Gc(re):F;Math.abs(ge)>7&&(C.add("box",6063235,be,di(be,re)+.05,re,2.5,.09,1.3),(S!==4||Math.abs(ge)>18)&&C.add("box",6853261,F+ge,di(F+ge,R)+.025,R,1.3,.05,2.5))}if(X){const ge=S===4?-150:-300,re=S===4?0:-150;for(let be=ge+2;be<re;be+=5){const Me=Gc(be),W=di(Me,be),ue=-Math.atan2(di(Me,be+.25)-di(Me,be-.25),.5);for(const ce of[-1,1])C.add("box",16768113,Me+ce*.55,W+.12,be,.23,.12,1.65,ue,ce*.75,0,!0)}if(S===4)for(let be=0;be<3;be++){const Me=19+be*3,W=-105-be*3,ue=di(Me,W),ce=.8+be*.65;C.add("drum",4415347,Me,ue+ce/2,W,1.8,ce,1.8),C.add("drum",ve,Me,ue+ce-.08,W,1.81,.16,1.81),N(Me,W,1.8,ue,ue+ce)}}if(S===4||S===1){let ge=function(me,Be,A,je){const Oe=di(me,Be),Xe=A*.047;C.add("drum",10189139,me,Oe+A*.5,Be,Xe,A,Xe),N(me,Be,Xe,Oe,Oe+A);for(const he of[.23,.46,.7,.91])C.add("drum",12428668,me,Oe+A*he,Be,Xe*1.11,A*.021,Xe*1.11);C.add("leaf",7643722,me,Oe+A,Be,Xe*2,Xe*2,Xe*2);for(let he=0;he<8;he++){const lt=je+he*Math.PI/4,D=A*(he%2?.66:.77);C.add("frond",he%2?5344854:6858850,me,Oe+A,Be,D,D,D,0,lt,he%2?.24:-.03)}},re=function(me,Be,A,je,Oe){const Xe=di(me,Be),he=(H,K,fe,we)=>{C.add("drum",we,me,Xe+(K+fe)/2,Be,H,fe-K,H),N(me,Be,H,Xe+K,Xe+fe)};he(A*1.07,0,.8,ue),he(A,.8,je*.33,Me),he(A*.97,je*.33,je*.48,Ee),he(A*1.03,je*.48,je*.53,W),he(A*.79,je*.53,je*.83,Oe),he(A*.84,je*.83,je*.89,Me);for(let H=0;H<12;H++){const K=H*Math.PI/6,fe=Math.sin(K),we=Math.cos(K);C.add("box",Me,me+fe*A*.97,Xe+je*.4,Be+we*A*.97,.26,je*.16,.34,0,K),C.add("box",Me,me+fe*A*.79,Xe+je*.68,Be+we*A*.79,.19,je*.3,.3,0,K)}const lt=Xe+je*.89,D=A*.73,y=je*.29;C.add("dome",Oe,me,lt,Be,D,y,D);for(let H=0;H<4;H++)C.add("rib",W,me,lt,Be,D+.035,y+.035,2,0,H*Math.PI/4);for(let H=0;H<8;H++){const K=H/8;N(me,Be,D*Math.sqrt(1-K*K),lt+y*K,lt+y*(H+1)/8)}C.add("drum",ue,me,lt+y+.24,Be,.35,.5,.35)},be=function(me,Be,A,je){const Oe=di(me,Be),Xe=A*2;for(let he=-1;he<=1;he++){const lt=me+Math.cos(je)*Xe*he,D=Be-Math.sin(je)*Xe*he;C.add("arch",Me,lt,Oe+3.5,D,A,A,.95,0,je);for(let y=1;y<8;y++){const H=y*Math.PI/8,K=A*Math.cos(H),fe=Oe+3.5+A*Math.sin(H);N(lt+Math.cos(je)*K,D-Math.sin(je)*K,A*.26,fe-A*.14,fe+A*.14)}}for(const he of[-1.5,-.5,.5,1.5]){const lt=me+Math.cos(je)*Xe*he,D=Be-Math.sin(je)*Xe*he;C.add("drum",ue,lt,Oe+.18,D,.53,.36,.53),C.add("drum",Me,lt,Oe+1.85,D,.35,3.2,.35),C.add("drum",W,lt,Oe+3.36,D,.49,.38,.49),N(lt,D,.49,Oe,Oe+3.6)}};const Me=15852223,W=16772557,ue=13479555,Ee=6654353;if(S===4){re(-21,-59,5.6,9,3312042),re(-36,-76,8.2,15,5085357),re(45,-75,8.5,17.8,5281971),re(66,-91,6.8,10,5673119),be(-16,-52,2.4,.23),be(45,-56,2.85,-.4);for(const[me,Be,A]of[[-8,-64,8],[31,-59,8.5],[-14,-82,10],[36,-84,7.2],[-7,-124,9],[28,-130,10.3]])ge(me,Be,A,me)}else{re(-24,-305,6.1,11.7,5802399),re(27,-311,7.2,14.3,6329516),be(-22,-289,2.55,.16),be(23,-295,2.55,-.24);for(const[me,Be,A]of[[14,-169,9],[-27,-185,9.7],[11,-242,8.8],[-15,-264,10],[-11,-291,7.7],[12,-302,9]])ge(me,Be,A,me*.35)}}const Re=R-32;if(S===1)N(F,Re,11,0,8),N(F,Re,8.4,8,43),N(F,Re,10.4,43,55),N(F,Re,9.8,55,72);else if(S===8||S===5)N(F,Re,S===5?24:9,0,S===5?37.5:48);else if(S===2){N(F,Re,10,0,8);for(const ge of[-1,1])N(F+ge*10,Re,5.5,0,38)}else if(S===3)N(F,Re,3.2,0,27),N(F,Re,15,23,40);else if(S===7)for(const[ge,re]of[[0,27],[-9,18],[8,22]])N(F+ge,Re,5,0,4.4),N(F+ge,Re,5,4.4,re);else if(S!==4)for(const ge of[-1,0,1])N(F+ge*7,Re+Math.abs(ge)*4,5,0,ge===0?32:20);for(let ge=0;ge<32;ge++){const re=F+(ge*71+S*31)%263-131,be=R+(ge*97+S*13)%263-131;if(Math.abs(re-F)<15||Math.abs(be-R)<10||Math.abs(re-Gc(be))<8||S===4&&Math.hypot(re,be)<58)continue;const Me=di(re,be),W=.8+ge%5*.18;if(S===3||S===4){const ue=(S===3?7:4)*W;C.add("drum",6639175,re,Me+ue/2,be,.66*W,ue,.66*W),C.add("leaf",ge%2?4818538:5740923,re,Me+ue+1.5*W,be,3*W,3.2*W,3*W),N(re,be,.66*W,Me,Me+ue),N(re,be,2.7*W,Me+ue,Me+ue+4*W)}else if(S===8){const ue=ge*Math.PI/2;C.add("box",4810617,re,Me+1.1*W,be,3.2*W,2.2*W,2.7*W,0,ue),C.add("box",15783072,re,Me+2.24*W,be,2.9*W,.12*W,2.45*W,0,ue),N(re,be,2*W,Me,Me+2.3*W)}else{const ue=S===5?7557716:S===2?6444404:S===6?12819308:7837581;if(C.add("rock",ue,re,Me+1.25*W,be,1.55*W,1.25*W,1.55*W,0,ge),N(re,be,1.5*W,Me,Me+2.5*W),S===7||S===0||S===5){const ce=(S===7?4.5:S===0?2.5:1.1)*W;C.add("leaf",S===5?15169861:ge%2?ve:12286651,re,Me+2*W+ce/2,be,W,ce/2,W,0,ge,.22,S===5),N(re,be,W,Me+2*W,Me+2*W+ce)}}}return C.finish(),i.add(T),{group:T,terrain:J,solids:O}}function b(S,T){i.remove(T.group),T.group.traverse(O=>{O instanceof is&&O.dispose()}),T.terrain.dispose(),t.delete(S)}let L=1/0,w=1/0,U=-1;function x(S,T){const O=uh(S)+3*uh(T);if(O===U&&Math.abs(S-L)<5&&Math.abs(T-w)<5)return;L=S,w=T,U=O;const F=[];for(let N=0;N<9;N++){if(N===O)continue;const k=n[N],B=Math.hypot(Math.max(0,Math.abs(S-k.x)-150),Math.max(0,Math.abs(T-k.z)-150));B<62&&F.push({id:N,dist:B})}F.sort((N,k)=>N.dist-k.dist||N.id-k.id);const R=[O,...F.slice(0,2).map(N=>N.id)];let C=!1;for(const[N,k]of t)R.includes(N)||(b(N,k),C=!0);for(const N of R)t.has(N)||(t.set(N,M(N)),C=!0);if(C){e.length=0;for(const N of t.values())e.push(...N.solids)}}function P(){for(const[S,T]of t)b(S,T);i.traverse(S=>{S instanceof is&&S.dispose()}),Object.values(s).forEach(S=>S.dispose()),r.dispose(),a.dispose(),l.dispose(),u.dispose(),d.dispose(),e.length=0,i.clear()}return x(0,0),{root:i,update:x,animate:_,dispose:P,floor:di,solids:e}}var Gt;(function(i){i.assertEqual=s=>{};function e(s){}i.assertIs=e;function t(s){throw new Error}i.assertNever=t,i.arrayToEnum=s=>{const r={};for(const a of s)r[a]=a;return r},i.getValidEnumValues=s=>{const r=i.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),a={};for(const o of r)a[o]=s[o];return i.objectValues(a)},i.objectValues=s=>i.objectKeys(s).map(function(r){return s[r]}),i.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const r=[];for(const a in s)Object.prototype.hasOwnProperty.call(s,a)&&r.push(a);return r},i.find=(s,r)=>{for(const a of s)if(r(a))return a},i.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function n(s,r=" | "){return s.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}i.joinValues=n,i.jsonStringifyReplacer=(s,r)=>typeof r=="bigint"?r.toString():r})(Gt||(Gt={}));var hh;(function(i){i.mergeShapes=(e,t)=>({...e,...t})})(hh||(hh={}));const tt=Gt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),ws=i=>{switch(typeof i){case"undefined":return tt.undefined;case"string":return tt.string;case"number":return Number.isNaN(i)?tt.nan:tt.number;case"boolean":return tt.boolean;case"function":return tt.function;case"bigint":return tt.bigint;case"symbol":return tt.symbol;case"object":return Array.isArray(i)?tt.array:i===null?tt.null:i.then&&typeof i.then=="function"&&i.catch&&typeof i.catch=="function"?tt.promise:typeof Map<"u"&&i instanceof Map?tt.map:typeof Set<"u"&&i instanceof Set?tt.set:typeof Date<"u"&&i instanceof Date?tt.date:tt.object;default:return tt.unknown}},Le=Gt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class ds extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},s=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(s);else if(a.code==="invalid_return_type")s(a.returnTypeError);else if(a.code==="invalid_arguments")s(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,c=0;for(;c<a.path.length;){const l=a.path[c];c===a.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(a))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return s(this),n}static assert(e){if(!(e instanceof ds))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,Gt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const s of this.issues)if(s.path.length>0){const r=s.path[0];t[r]=t[r]||[],t[r].push(e(s))}else n.push(e(s));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}ds.create=i=>new ds(i);const jl=(i,e)=>{let t;switch(i.code){case Le.invalid_type:i.received===tt.undefined?t="Required":t=`Expected ${i.expected}, received ${i.received}`;break;case Le.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(i.expected,Gt.jsonStringifyReplacer)}`;break;case Le.unrecognized_keys:t=`Unrecognized key(s) in object: ${Gt.joinValues(i.keys,", ")}`;break;case Le.invalid_union:t="Invalid input";break;case Le.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${Gt.joinValues(i.options)}`;break;case Le.invalid_enum_value:t=`Invalid enum value. Expected ${Gt.joinValues(i.options)}, received '${i.received}'`;break;case Le.invalid_arguments:t="Invalid function arguments";break;case Le.invalid_return_type:t="Invalid function return type";break;case Le.invalid_date:t="Invalid date";break;case Le.invalid_string:typeof i.validation=="object"?"includes"in i.validation?(t=`Invalid input: must include "${i.validation.includes}"`,typeof i.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${i.validation.position}`)):"startsWith"in i.validation?t=`Invalid input: must start with "${i.validation.startsWith}"`:"endsWith"in i.validation?t=`Invalid input: must end with "${i.validation.endsWith}"`:Gt.assertNever(i.validation):i.validation!=="regex"?t=`Invalid ${i.validation}`:t="Invalid";break;case Le.too_small:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at least":"more than"} ${i.minimum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at least":"over"} ${i.minimum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="bigint"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(i.minimum))}`:t="Invalid input";break;case Le.too_big:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at most":"less than"} ${i.maximum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at most":"under"} ${i.maximum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="bigint"?t=`BigInt must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly":i.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(i.maximum))}`:t="Invalid input";break;case Le.custom:t="Invalid input";break;case Le.invalid_intersection_types:t="Intersection results could not be merged";break;case Le.not_multiple_of:t=`Number must be a multiple of ${i.multipleOf}`;break;case Le.not_finite:t="Number must be finite";break;default:t=e.defaultError,Gt.assertNever(i)}return{message:t}};let dM=jl;function hM(){return dM}const fM=i=>{const{data:e,path:t,errorMaps:n,issueData:s}=i,r=[...t,...s.path||[]],a={...s,path:r};if(s.message!==void 0)return{...s,path:r,message:s.message};let o="";const c=n.filter(l=>!!l).slice().reverse();for(const l of c)o=l(a,{data:e,defaultError:o}).message;return{...s,path:r,message:o}};function Ze(i,e){const t=hM(),n=fM({issueData:e,data:i.data,path:i.path,errorMaps:[i.common.contextualErrorMap,i.schemaErrorMap,t,t===jl?void 0:jl].filter(s=>!!s)});i.common.issues.push(n)}class ai{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const s of t){if(s.status==="aborted")return _t;s.status==="dirty"&&e.dirty(),n.push(s.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const s of t){const r=await s.key,a=await s.value;n.push({key:r,value:a})}return ai.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const s of t){const{key:r,value:a}=s;if(r.status==="aborted"||a.status==="aborted")return _t;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||s.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const _t=Object.freeze({status:"aborted"}),ya=i=>({status:"dirty",value:i}),gi=i=>({status:"valid",value:i}),fh=i=>i.status==="aborted",ph=i=>i.status==="dirty",Hr=i=>i.status==="valid",Ho=i=>typeof Promise<"u"&&i instanceof Promise;var rt;(function(i){i.errToObj=e=>typeof e=="string"?{message:e}:e||{},i.toString=e=>typeof e=="string"?e:e?.message})(rt||(rt={}));class Ls{constructor(e,t,n,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const mh=(i,e)=>{if(Hr(e))return{success:!0,data:e.value};if(!i.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new ds(i.common.issues);return this._error=t,this._error}}};function It(i){if(!i)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:s}=i;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(a,o)=>{const{message:c}=i;return a.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:s}}class kt{get description(){return this._def.description}_getType(e){return ws(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:ws(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new ai,ctx:{common:e.parent.common,data:e.data,parsedType:ws(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(Ho(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ws(e)},s=this._parseSync({data:e,path:n.path,parent:n});return mh(n,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ws(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return Hr(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>Hr(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ws(e)},s=this._parse({data:e,path:n.path,parent:n}),r=await(Ho(s)?s:Promise.resolve(s));return mh(n,r)}refine(e,t){const n=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,r)=>{const a=e(s),o=()=>r.addIssue({code:Le.custom,...n(s)});return typeof Promise<"u"&&a instanceof Promise?a.then(c=>c?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,s)=>e(n)?!0:(s.addIssue(typeof t=="function"?t(n,s):t),!1))}_refinement(e){return new Xr({schema:this,typeName:vt.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Rs.create(this,this._def)}nullable(){return qr.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Vi.create(this)}promise(){return qo.create(this,this._def)}or(e){return jo.create([this,e],this._def)}and(e){return Xo.create(this,e,this._def)}transform(e){return new Xr({...It(this._def),schema:this,typeName:vt.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Yl({...It(this._def),innerType:this,defaultValue:t,typeName:vt.ZodDefault})}brand(){return new FM({typeName:vt.ZodBranded,type:this,...It(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new $l({...It(this._def),innerType:this,catchValue:t,typeName:vt.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return Tu.create(this,e)}readonly(){return Jl.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const pM=/^c[^\s-]{8,}$/i,mM=/^[0-9a-z]+$/,gM=/^[0-9A-HJKMNP-TV-Z]{26}$/i,xM=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,_M=/^[a-z0-9_-]{21}$/i,vM=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,yM=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,MM=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,bM="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Hc;const SM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,wM=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,EM=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,TM=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,AM=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,CM=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Df="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",RM=new RegExp(`^${Df}$`);function Uf(i){let e="[0-5]\\d";i.precision?e=`${e}\\.\\d{${i.precision}}`:i.precision==null&&(e=`${e}(\\.\\d+)?`);const t=i.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function PM(i){return new RegExp(`^${Uf(i)}$`)}function IM(i){let e=`${Df}T${Uf(i)}`;const t=[];return t.push(i.local?"Z?":"Z"),i.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function LM(i,e){return!!((e==="v4"||!e)&&SM.test(i)||(e==="v6"||!e)&&EM.test(i))}function NM(i,e){if(!vM.test(i))return!1;try{const[t]=i.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(n));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function DM(i,e){return!!((e==="v4"||!e)&&wM.test(i)||(e==="v6"||!e)&&TM.test(i))}class Cs extends kt{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==tt.string){const r=this._getOrReturnCtx(e);return Ze(r,{code:Le.invalid_type,expected:tt.string,received:r.parsedType}),_t}const n=new ai;let s;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(s=this._getOrReturnCtx(e,s),a?Ze(s,{code:Le.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&Ze(s,{code:Le.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")MM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"email",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")Hc||(Hc=new RegExp(bM,"u")),Hc.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"emoji",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")xM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"uuid",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")_M.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"nanoid",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")pM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"cuid",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")mM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"cuid2",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")gM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"ulid",code:Le.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),Ze(s,{validation:"url",code:Le.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"regex",code:Le.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?IM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?RM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?PM(r).test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?yM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"duration",code:Le.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?LM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"ip",code:Le.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?NM(e.data,r.alg)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"jwt",code:Le.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?DM(e.data,r.version)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"cidr",code:Le.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?AM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"base64",code:Le.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?CM.test(e.data)||(s=this._getOrReturnCtx(e,s),Ze(s,{validation:"base64url",code:Le.invalid_string,message:r.message}),n.dirty()):Gt.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(s=>e.test(s),{validation:t,code:Le.invalid_string,...rt.errToObj(n)})}_addCheck(e){return new Cs({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...rt.errToObj(e)})}url(e){return this._addCheck({kind:"url",...rt.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...rt.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...rt.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...rt.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...rt.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...rt.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...rt.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...rt.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...rt.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...rt.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...rt.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...rt.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...rt.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...rt.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...rt.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...rt.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...rt.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...rt.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...rt.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...rt.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...rt.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...rt.errToObj(t)})}nonempty(e){return this.min(1,rt.errToObj(e))}trim(){return new Cs({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Cs({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Cs({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Cs.create=i=>new Cs({checks:[],typeName:vt.ZodString,coerce:i?.coerce??!1,...It(i)});function UM(i,e){const t=(i.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,s=t>n?t:n,r=Number.parseInt(i.toFixed(s).replace(".","")),a=Number.parseInt(e.toFixed(s).replace(".",""));return r%a/10**s}class Wr extends kt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==tt.number){const r=this._getOrReturnCtx(e);return Ze(r,{code:Le.invalid_type,expected:tt.number,received:r.parsedType}),_t}let n;const s=new ai;for(const r of this._def.checks)r.kind==="int"?Gt.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.invalid_type,expected:"integer",received:"float",message:r.message}),s.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="multipleOf"?UM(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.not_finite,message:r.message}),s.dirty()):Gt.assertNever(r);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,rt.toString(t))}gt(e,t){return this.setLimit("min",e,!1,rt.toString(t))}lte(e,t){return this.setLimit("max",e,!0,rt.toString(t))}lt(e,t){return this.setLimit("max",e,!1,rt.toString(t))}setLimit(e,t,n,s){return new Wr({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:rt.toString(s)}]})}_addCheck(e){return new Wr({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:rt.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:rt.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:rt.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:rt.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:rt.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:rt.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:rt.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:rt.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:rt.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&Gt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Wr.create=i=>new Wr({checks:[],typeName:vt.ZodNumber,coerce:i?.coerce||!1,...It(i)});class Oa extends kt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==tt.bigint)return this._getInvalidInput(e);let n;const s=new ai;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),Ze(n,{code:Le.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):Gt.assertNever(r);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return Ze(t,{code:Le.invalid_type,expected:tt.bigint,received:t.parsedType}),_t}gte(e,t){return this.setLimit("min",e,!0,rt.toString(t))}gt(e,t){return this.setLimit("min",e,!1,rt.toString(t))}lte(e,t){return this.setLimit("max",e,!0,rt.toString(t))}lt(e,t){return this.setLimit("max",e,!1,rt.toString(t))}setLimit(e,t,n,s){return new Oa({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:rt.toString(s)}]})}_addCheck(e){return new Oa({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:rt.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:rt.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:rt.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:rt.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:rt.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Oa.create=i=>new Oa({checks:[],typeName:vt.ZodBigInt,coerce:i?.coerce??!1,...It(i)});class Xl extends kt{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==tt.boolean){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.boolean,received:n.parsedType}),_t}return gi(e.data)}}Xl.create=i=>new Xl({typeName:vt.ZodBoolean,coerce:i?.coerce||!1,...It(i)});class Wo extends kt{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==tt.date){const r=this._getOrReturnCtx(e);return Ze(r,{code:Le.invalid_type,expected:tt.date,received:r.parsedType}),_t}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return Ze(r,{code:Le.invalid_date}),_t}const n=new ai;let s;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(s=this._getOrReturnCtx(e,s),Ze(s,{code:Le.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):Gt.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Wo({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:rt.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:rt.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Wo.create=i=>new Wo({checks:[],coerce:i?.coerce||!1,typeName:vt.ZodDate,...It(i)});class gh extends kt{_parse(e){if(this._getType(e)!==tt.symbol){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.symbol,received:n.parsedType}),_t}return gi(e.data)}}gh.create=i=>new gh({typeName:vt.ZodSymbol,...It(i)});class xh extends kt{_parse(e){if(this._getType(e)!==tt.undefined){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.undefined,received:n.parsedType}),_t}return gi(e.data)}}xh.create=i=>new xh({typeName:vt.ZodUndefined,...It(i)});class _h extends kt{_parse(e){if(this._getType(e)!==tt.null){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.null,received:n.parsedType}),_t}return gi(e.data)}}_h.create=i=>new _h({typeName:vt.ZodNull,...It(i)});class vh extends kt{constructor(){super(...arguments),this._any=!0}_parse(e){return gi(e.data)}}vh.create=i=>new vh({typeName:vt.ZodAny,...It(i)});class yh extends kt{constructor(){super(...arguments),this._unknown=!0}_parse(e){return gi(e.data)}}yh.create=i=>new yh({typeName:vt.ZodUnknown,...It(i)});class Ns extends kt{_parse(e){const t=this._getOrReturnCtx(e);return Ze(t,{code:Le.invalid_type,expected:tt.never,received:t.parsedType}),_t}}Ns.create=i=>new Ns({typeName:vt.ZodNever,...It(i)});class Mh extends kt{_parse(e){if(this._getType(e)!==tt.undefined){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.void,received:n.parsedType}),_t}return gi(e.data)}}Mh.create=i=>new Mh({typeName:vt.ZodVoid,...It(i)});class Vi extends kt{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),s=this._def;if(t.parsedType!==tt.array)return Ze(t,{code:Le.invalid_type,expected:tt.array,received:t.parsedType}),_t;if(s.exactLength!==null){const a=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(a||o)&&(Ze(t,{code:a?Le.too_big:Le.too_small,minimum:o?s.exactLength.value:void 0,maximum:a?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),n.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(Ze(t,{code:Le.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),n.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(Ze(t,{code:Le.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>s.type._parseAsync(new Ls(t,a,t.path,o)))).then(a=>ai.mergeArray(n,a));const r=[...t.data].map((a,o)=>s.type._parseSync(new Ls(t,a,t.path,o)));return ai.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new Vi({...this._def,minLength:{value:e,message:rt.toString(t)}})}max(e,t){return new Vi({...this._def,maxLength:{value:e,message:rt.toString(t)}})}length(e,t){return new Vi({...this._def,exactLength:{value:e,message:rt.toString(t)}})}nonempty(e){return this.min(1,e)}}Vi.create=(i,e)=>new Vi({type:i,minLength:null,maxLength:null,exactLength:null,typeName:vt.ZodArray,...It(e)});function Pr(i){if(i instanceof yn){const e={};for(const t in i.shape){const n=i.shape[t];e[t]=Rs.create(Pr(n))}return new yn({...i._def,shape:()=>e})}else return i instanceof Vi?new Vi({...i._def,type:Pr(i.element)}):i instanceof Rs?Rs.create(Pr(i.unwrap())):i instanceof qr?qr.create(Pr(i.unwrap())):i instanceof sr?sr.create(i.items.map(e=>Pr(e))):i}class yn extends kt{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=Gt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==tt.object){const l=this._getOrReturnCtx(e);return Ze(l,{code:Le.invalid_type,expected:tt.object,received:l.parsedType}),_t}const{status:n,ctx:s}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Ns&&this._def.unknownKeys==="strip"))for(const l in s.data)a.includes(l)||o.push(l);const c=[];for(const l of a){const u=r[l],d=s.data[l];c.push({key:{status:"valid",value:l},value:u._parse(new Ls(s,d,s.path,l)),alwaysSet:l in s.data})}if(this._def.catchall instanceof Ns){const l=this._def.unknownKeys;if(l==="passthrough")for(const u of o)c.push({key:{status:"valid",value:u},value:{status:"valid",value:s.data[u]}});else if(l==="strict")o.length>0&&(Ze(s,{code:Le.unrecognized_keys,keys:o}),n.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const u of o){const d=s.data[u];c.push({key:{status:"valid",value:u},value:l._parse(new Ls(s,d,s.path,u)),alwaysSet:u in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const l=[];for(const u of c){const d=await u.key,h=await u.value;l.push({key:d,value:h,alwaysSet:u.alwaysSet})}return l}).then(l=>ai.mergeObjectSync(n,l)):ai.mergeObjectSync(n,c)}get shape(){return this._def.shape()}strict(e){return rt.errToObj,new yn({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const s=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:rt.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new yn({...this._def,unknownKeys:"strip"})}passthrough(){return new yn({...this._def,unknownKeys:"passthrough"})}extend(e){return new yn({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new yn({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:vt.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new yn({...this._def,catchall:e})}pick(e){const t={};for(const n of Gt.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new yn({...this._def,shape:()=>t})}omit(e){const t={};for(const n of Gt.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new yn({...this._def,shape:()=>t})}deepPartial(){return Pr(this)}partial(e){const t={};for(const n of Gt.objectKeys(this.shape)){const s=this.shape[n];e&&!e[n]?t[n]=s:t[n]=s.optional()}return new yn({...this._def,shape:()=>t})}required(e){const t={};for(const n of Gt.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof Rs;)r=r._def.innerType;t[n]=r}return new yn({...this._def,shape:()=>t})}keyof(){return Ff(Gt.objectKeys(this.shape))}}yn.create=(i,e)=>new yn({shape:()=>i,unknownKeys:"strip",catchall:Ns.create(),typeName:vt.ZodObject,...It(e)});yn.strictCreate=(i,e)=>new yn({shape:()=>i,unknownKeys:"strict",catchall:Ns.create(),typeName:vt.ZodObject,...It(e)});yn.lazycreate=(i,e)=>new yn({shape:i,unknownKeys:"strip",catchall:Ns.create(),typeName:vt.ZodObject,...It(e)});class jo extends kt{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function s(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new ds(o.ctx.common.issues));return Ze(t,{code:Le.invalid_union,unionErrors:a}),_t}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(s);{let r;const a=[];for(const c of n){const l={...t,common:{...t.common,issues:[]},parent:null},u=c._parseSync({data:t.data,path:t.path,parent:l});if(u.status==="valid")return u;u.status==="dirty"&&!r&&(r={result:u,ctx:l}),l.common.issues.length&&a.push(l.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(c=>new ds(c));return Ze(t,{code:Le.invalid_union,unionErrors:o}),_t}}get options(){return this._def.options}}jo.create=(i,e)=>new jo({options:i,typeName:vt.ZodUnion,...It(e)});function ql(i,e){const t=ws(i),n=ws(e);if(i===e)return{valid:!0,data:i};if(t===tt.object&&n===tt.object){const s=Gt.objectKeys(e),r=Gt.objectKeys(i).filter(o=>s.indexOf(o)!==-1),a={...i,...e};for(const o of r){const c=ql(i[o],e[o]);if(!c.valid)return{valid:!1};a[o]=c.data}return{valid:!0,data:a}}else if(t===tt.array&&n===tt.array){if(i.length!==e.length)return{valid:!1};const s=[];for(let r=0;r<i.length;r++){const a=i[r],o=e[r],c=ql(a,o);if(!c.valid)return{valid:!1};s.push(c.data)}return{valid:!0,data:s}}else return t===tt.date&&n===tt.date&&+i==+e?{valid:!0,data:i}:{valid:!1}}class Xo extends kt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=(r,a)=>{if(fh(r)||fh(a))return _t;const o=ql(r.value,a.value);return o.valid?((ph(r)||ph(a))&&t.dirty(),{status:t.value,value:o.data}):(Ze(n,{code:Le.invalid_intersection_types}),_t)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>s(r,a)):s(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}Xo.create=(i,e,t)=>new Xo({left:i,right:e,typeName:vt.ZodIntersection,...It(t)});class sr extends kt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==tt.array)return Ze(n,{code:Le.invalid_type,expected:tt.array,received:n.parsedType}),_t;if(n.data.length<this._def.items.length)return Ze(n,{code:Le.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),_t;!this._def.rest&&n.data.length>this._def.items.length&&(Ze(n,{code:Le.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new Ls(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>ai.mergeArray(t,a)):ai.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new sr({...this._def,rest:e})}}sr.create=(i,e)=>{if(!Array.isArray(i))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new sr({items:i,typeName:vt.ZodTuple,rest:null,...It(e)})};class bh extends kt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==tt.map)return Ze(n,{code:Le.invalid_type,expected:tt.map,received:n.parsedType}),_t;const s=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,c],l)=>({key:s._parse(new Ls(n,o,n.path,[l,"key"])),value:r._parse(new Ls(n,c,n.path,[l,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of a){const l=await c.key,u=await c.value;if(l.status==="aborted"||u.status==="aborted")return _t;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of a){const l=c.key,u=c.value;if(l.status==="aborted"||u.status==="aborted")return _t;(l.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(l.value,u.value)}return{status:t.value,value:o}}}}bh.create=(i,e,t)=>new bh({valueType:e,keyType:i,typeName:vt.ZodMap,...It(t)});class ka extends kt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==tt.set)return Ze(n,{code:Le.invalid_type,expected:tt.set,received:n.parsedType}),_t;const s=this._def;s.minSize!==null&&n.data.size<s.minSize.value&&(Ze(n,{code:Le.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&n.data.size>s.maxSize.value&&(Ze(n,{code:Le.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const r=this._def.valueType;function a(c){const l=new Set;for(const u of c){if(u.status==="aborted")return _t;u.status==="dirty"&&t.dirty(),l.add(u.value)}return{status:t.value,value:l}}const o=[...n.data.values()].map((c,l)=>r._parse(new Ls(n,c,n.path,l)));return n.common.async?Promise.all(o).then(c=>a(c)):a(o)}min(e,t){return new ka({...this._def,minSize:{value:e,message:rt.toString(t)}})}max(e,t){return new ka({...this._def,maxSize:{value:e,message:rt.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}ka.create=(i,e)=>new ka({valueType:i,minSize:null,maxSize:null,typeName:vt.ZodSet,...It(e)});class Sh extends kt{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Sh.create=(i,e)=>new Sh({getter:i,typeName:vt.ZodLazy,...It(e)});class Zl extends kt{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return Ze(t,{received:t.data,code:Le.invalid_literal,expected:this._def.value}),_t}return{status:"valid",value:e.data}}get value(){return this._def.value}}Zl.create=(i,e)=>new Zl({value:i,typeName:vt.ZodLiteral,...It(e)});function Ff(i,e){return new jr({values:i,typeName:vt.ZodEnum,...It(e)})}class jr extends kt{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return Ze(t,{expected:Gt.joinValues(n),received:t.parsedType,code:Le.invalid_type}),_t}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return Ze(t,{received:t.data,code:Le.invalid_enum_value,options:n}),_t}return gi(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return jr.create(e,{...this._def,...t})}exclude(e,t=this._def){return jr.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}jr.create=Ff;class wh extends kt{_parse(e){const t=Gt.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==tt.string&&n.parsedType!==tt.number){const s=Gt.objectValues(t);return Ze(n,{expected:Gt.joinValues(s),received:n.parsedType,code:Le.invalid_type}),_t}if(this._cache||(this._cache=new Set(Gt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=Gt.objectValues(t);return Ze(n,{received:n.data,code:Le.invalid_enum_value,options:s}),_t}return gi(e.data)}get enum(){return this._def.values}}wh.create=(i,e)=>new wh({values:i,typeName:vt.ZodNativeEnum,...It(e)});class qo extends kt{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==tt.promise&&t.common.async===!1)return Ze(t,{code:Le.invalid_type,expected:tt.promise,received:t.parsedType}),_t;const n=t.parsedType===tt.promise?t.data:Promise.resolve(t.data);return gi(n.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}qo.create=(i,e)=>new qo({type:i,typeName:vt.ZodPromise,...It(e)});class Xr extends kt{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===vt.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=this._def.effect||null,r={addIssue:a=>{Ze(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),s.type==="preprocess"){const a=s.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return _t;const c=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return c.status==="aborted"?_t:c.status==="dirty"||t.value==="dirty"?ya(c.value):c});{if(t.value==="aborted")return _t;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?_t:o.status==="dirty"||t.value==="dirty"?ya(o.value):o}}if(s.type==="refinement"){const a=o=>{const c=s.refinement(o,r);if(n.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?_t:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?_t:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Hr(a))return _t;const o=s.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>Hr(a)?Promise.resolve(s.transform(a.value,r)).then(o=>({status:t.value,value:o})):_t);Gt.assertNever(s)}}Xr.create=(i,e,t)=>new Xr({schema:i,typeName:vt.ZodEffects,effect:e,...It(t)});Xr.createWithPreprocess=(i,e,t)=>new Xr({schema:e,effect:{type:"preprocess",transform:i},typeName:vt.ZodEffects,...It(t)});class Rs extends kt{_parse(e){return this._getType(e)===tt.undefined?gi(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Rs.create=(i,e)=>new Rs({innerType:i,typeName:vt.ZodOptional,...It(e)});class qr extends kt{_parse(e){return this._getType(e)===tt.null?gi(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}qr.create=(i,e)=>new qr({innerType:i,typeName:vt.ZodNullable,...It(e)});class Yl extends kt{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===tt.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Yl.create=(i,e)=>new Yl({innerType:i,typeName:vt.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...It(e)});class $l extends kt{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Ho(s)?s.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new ds(n.common.issues)},input:n.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new ds(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}$l.create=(i,e)=>new $l({innerType:i,typeName:vt.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...It(e)});class Eh extends kt{_parse(e){if(this._getType(e)!==tt.nan){const n=this._getOrReturnCtx(e);return Ze(n,{code:Le.invalid_type,expected:tt.nan,received:n.parsedType}),_t}return{status:"valid",value:e.data}}}Eh.create=i=>new Eh({typeName:vt.ZodNaN,...It(i)});class FM extends kt{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class Tu extends kt{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?_t:r.status==="dirty"?(t.dirty(),ya(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const s=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return s.status==="aborted"?_t:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:n.path,parent:n})}}static create(e,t){return new Tu({in:e,out:t,typeName:vt.ZodPipeline})}}class Jl extends kt{_parse(e){const t=this._def.innerType._parse(e),n=s=>(Hr(s)&&(s.value=Object.freeze(s.value)),s);return Ho(t)?t.then(s=>n(s)):n(t)}unwrap(){return this._def.innerType}}Jl.create=(i,e)=>new Jl({innerType:i,typeName:vt.ZodReadonly,...It(e)});var vt;(function(i){i.ZodString="ZodString",i.ZodNumber="ZodNumber",i.ZodNaN="ZodNaN",i.ZodBigInt="ZodBigInt",i.ZodBoolean="ZodBoolean",i.ZodDate="ZodDate",i.ZodSymbol="ZodSymbol",i.ZodUndefined="ZodUndefined",i.ZodNull="ZodNull",i.ZodAny="ZodAny",i.ZodUnknown="ZodUnknown",i.ZodNever="ZodNever",i.ZodVoid="ZodVoid",i.ZodArray="ZodArray",i.ZodObject="ZodObject",i.ZodUnion="ZodUnion",i.ZodDiscriminatedUnion="ZodDiscriminatedUnion",i.ZodIntersection="ZodIntersection",i.ZodTuple="ZodTuple",i.ZodRecord="ZodRecord",i.ZodMap="ZodMap",i.ZodSet="ZodSet",i.ZodFunction="ZodFunction",i.ZodLazy="ZodLazy",i.ZodLiteral="ZodLiteral",i.ZodEnum="ZodEnum",i.ZodEffects="ZodEffects",i.ZodNativeEnum="ZodNativeEnum",i.ZodOptional="ZodOptional",i.ZodNullable="ZodNullable",i.ZodDefault="ZodDefault",i.ZodCatch="ZodCatch",i.ZodPromise="ZodPromise",i.ZodBranded="ZodBranded",i.ZodPipeline="ZodPipeline",i.ZodReadonly="ZodReadonly"})(vt||(vt={}));const fi=Cs.create,os=Wr.create,Of=Xl.create;Ns.create;const ts=Vi.create,Ei=yn.create;jo.create;Xo.create;sr.create;const OM=Zl.create,Ur=jr.create;qo.create;Rs.create;qr.create;const Kl=Ur(["ostronauti","senhorTempo","magico","espinhoso","martelaca","lancaChamas","cabecaDura"]),kf=["auto","high","medium","low","battery"],gn=os().int().nonnegative().safe(),Wc=Ei({uid:fi().min(1),slot:Ur(["arma","armadura"]),name:fi(),rarity:fi(),rarityColor:gn,rarityHex:fi(),plus:gn,atk:gn,def:gn,lvl:gn}),Th=Ei({x:os().min(-80).max(80),y:os().min(0).max(32),z:os().min(-80).max(80)}),zf=Ei({scene:Ur(["plaza","arena"]),stage:Ur(["arrival","cell","return","lit"]),plaza:Th.extend({x:os().min(-450).max(450),z:os().min(-450).max(450),y:os().min(-80).max(300)}),arena:Th,explored:ts(fi().regex(/^[0-8]$/)).default(["4"]),portals:ts(gn.max(8)).default([4]),pin:gn.max(8).default(1),returned:Of().default(!1),portRings:gn.max(3).default(0),tower:Ei({stage:Ur(["offer","collect","turnIn","chest","done"]),gears:ts(gn.max(2)).max(3)}).default({stage:"offer",gears:[]})}),Ah=()=>({x:0,y:0,z:14}),Bf=()=>zf.parse({scene:"plaza",stage:"arrival",plaza:Ah(),arena:Ah()}),jc=Ei({schemaVersion:OM(3),userId:fi(),nickname:fi().max(20),isGuest:Of(),provider:fi(),createdAt:gn,lastSavedAt:gn,level:gn.min(1),xp:gn,coins:gn,gems:gn,energy:gn,selectedRobot:Kl,unlockedRobots:ts(Kl),inventory:ts(Wc),equipped:Ei({arma:Wc.nullable(),armadura:Wc.nullable()}),missions:Ei({currentIdx:gn,completed:ts(fi()),kills:gn,items:gn,visited:ts(fi())}),currentZone:fi(),bossProgress:Ei({defeatedIdx:os().int().min(-1).max(4),regional:ts(gn.max(4)).max(5).default([])}),world:zf,quality:Ur(kf)});function Au(){const i=Date.now();return{schemaVersion:3,userId:"guest_"+crypto.randomUUID(),nickname:"Lucca",isGuest:!0,provider:"guest",createdAt:i,lastSavedAt:i,level:1,xp:0,coins:0,gems:5,energy:30,selectedRobot:"ostronauti",unlockedRobots:[...Kl.options],inventory:[],equipped:{arma:null,armadura:null},missions:{currentIdx:0,completed:[],kills:0,items:0,visited:["centro"]},currentZone:"centro",bossProgress:{defeatedIdx:-1,regional:[]},world:Bf(),quality:"auto"}}function Ir(i){const e=Ei({schemaVersion:os().int().optional()}).parse(i).schemaVersion??1;if(e>3)throw new Error("Este progresso precisa de uma versão mais recente do jogo.");if(e===3)return jc.parse(i);if(e===2)return jc.parse({...i,schemaVersion:3});const t=Ei({missions:Ei({currentIdx:gn,completed:ts(fi())}).optional()}).passthrough().parse(i);if(!("userId"in t||"level"in t||"inventory"in t))throw new Error("Perfil antigo inválido.");return jc.parse({...Au(),...t,schemaVersion:3,world:Bf(),quality:"auto",missions:{currentIdx:0,completed:[],...t.missions,kills:0,items:0,visited:["centro"]}})}function Vf(i){let e=2166136261;for(const t of i)e=Math.imul(e^t,16777619);return(e>>>0).toString(16).padStart(8,"0")}function kM(i){const e=new TextEncoder().encode(JSON.stringify(i)),t=Array.from(e,n=>String.fromCharCode(n)).join("");return"RDL3."+Vf(e)+"."+btoa(t)}function zM(i){const e=i.replace(/\s/g,""),t=e.split(".");if(e.length>4e6||t.length!==3||!["RDL2","RDL3"].includes(t[0]))throw new Error("Código inválido.");const n=Uint8Array.from(atob(t[2]),s=>s.charCodeAt(0));if(Vf(n)!==t[1])throw new Error("Código incompleto.");return Ir(JSON.parse(new TextDecoder().decode(n)))}const za="profiles";let ma,Po=0;function Gf(){return ma||(ma=new Promise((i,e)=>{const t=indexedDB.open("robos-do-lucca",1);t.onupgradeneeded=()=>t.result.createObjectStore(za),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("Feche a outra aba do jogo e tente novamente.")),t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),ma=void 0},i(n)}}).catch(i=>{throw ma=void 0,i})),ma}async function Xc(i){const e=await Gf();return new Promise((t,n)=>{const s=e.transaction(za).objectStore(za).get(i);s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)})}async function Hf(i,e=!1){const t=await Gf();return new Promise((n,s)=>{const r=t.transaction(za,"readwrite"),a=r.objectStore(za),o=a.get("active");let c=!1;o.onsuccess=()=>{const l=o.result;if((l?.revision??0)!==Po){c=!0,r.abort();return}l&&!e&&a.put(l,"backup"),a.put({revision:Po+1,profile:i},"active")},r.oncomplete=()=>{Po++,n()},r.onabort=()=>s(c?new Error("Outra aba salvou uma partida. Reabra o jogo para continuar a partir dela."):r.error)})}let Ch=Promise.resolve();function Wf(i){const e=Ch.then(()=>Hf(i));return Ch=e.catch(()=>{}),e}async function BM(){const i=await Xc("active");if(Po=i?.revision??0,i)try{return Ir(i.profile)}catch(s){if(i.profile?.schemaVersion>3)throw s;const r=await Xc("backup");if(!r)throw s;const a=Ir(r.profile);return await Hf(a,!0),a}const e=localStorage.getItem("rdl:profile:active"),t=e===null?Au():Ir(JSON.parse(e));await Wf(t);const n=await Xc("active");if(!n||JSON.stringify(Ir(n.profile))!==JSON.stringify(Ir(t)))throw new Error("O progresso antigo foi preservado. Tente abrir o jogo novamente.");return t}const VM={auto:"Automático",high:"Alto",medium:"Médio",low:"Baixo",battery:"Economia"};function GM(i,e,t){let n,s=1.5,r=0,a=0,o=0,c=0,l=0,u=0;const d=()=>{c=0,o=0,r=0,a=0};function h(){i.setPixelRatio(Math.min(window.devicePixelRatio||1,s));const p=n==="high"||n==="medium"||n==="auto"&&s>1.01;if(i.shadowMap.enabled=p,e.castShadow=p,t){const g=t.geometry.getAttribute("position").count;t.geometry.setDrawRange(0,Math.round(g*(p?1:.25)))}}function f(p){n!==p&&(n=p,s=p==="high"?2:p==="medium"?1.25:p==="auto"?1.5:1,d(),h())}function m(p){if(p<=0||(c+=p,o++,c<1e3)||(l=c/o,u=Math.round(1e3/l),o=0,c=0,n!=="auto"))return;r=l>22?r+1:0,a=l<17.8?a+1:0;const g=r>=2?Math.max(1,s-.25):a>=6?Math.min(2,window.devicePixelRatio||1,s+.25):s;s!==g&&(s=g,d(),h())}function v(p){const{render:g,memory:_}=i.info;return[p,u+" FPS · "+l.toFixed(1)+" ms · "+i.getPixelRatio().toFixed(2)+"×",g.calls+" desenhos · "+g.triangles+" triângulos","GPU: "+_.geometries+" geometrias · "+_.textures+" texturas"].join(`
`)}return{configure:f,sample:m,report:v,reset:d}}function jf({profile:i,onSave:e,close:t}){const[n,s]=et.useState(i.nickname),[r,a]=et.useState(!1),[o,c]=et.useState(""),[l,u]=et.useState(""),[d,h]=et.useState(""),[f,m]=et.useState(null),[v,p]=et.useState(!1),[g,_]=et.useState(!1),M=et.useRef(null);async function b(L,w){_(!0);try{await e(L),m(null),p(!1),h(""),s(L.nickname??n),u(w)}catch{u("Falha ao gravar o progresso. Tente novamente.")}finally{_(!1)}}return E.jsx("div",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"dialog","aria-modal":"true","aria-label":"Configurações",children:[E.jsxs("header",{children:[E.jsxs("h2",{children:[E.jsx(it,{name:"settings"})," Configurações"]}),E.jsx("button",{"aria-label":"Fechar",onClick:t,children:E.jsx(it,{name:"close"})})]}),E.jsxs("form",{onSubmit:L=>{L.preventDefault(),b({nickname:n.trim()||"Lucca"},"Nome salvo.")},children:[E.jsxs("label",{children:["Nome no jogo",E.jsx("input",{maxLength:20,value:n,onChange:L=>s(L.target.value)})]}),E.jsx("button",{disabled:g,children:"Salvar"})]}),r?E.jsxs(E.Fragment,{children:[E.jsxs("label",{children:["Código de progresso",E.jsx("textarea",{ref:M,value:d,placeholder:"Cole aqui para restaurar",onChange:L=>{h(L.target.value),m(null)}})]}),E.jsxs("div",{className:"progress-actions",children:[E.jsx("button",{onClick:async()=>{const L=kM(i);h(L),m(null);try{await navigator.clipboard.writeText(L),u("Código copiado.")}catch{M.current?.focus(),M.current?.select(),u("Selecione e copie o código.")}},children:"Copiar progresso"}),E.jsx("button",{disabled:g||!d.trim(),onClick:()=>{try{m(zM(d)),p(!1),u("")}catch{u("Código inválido ou incompatível. Confira se está completo.")}},children:"Ler código"}),E.jsx("button",{disabled:g,onClick:()=>{p(!0),m(null)},children:"Apagar progresso"})]}),(v||f)&&E.jsxs("div",{children:[E.jsx("p",{children:f?"Usar a partida de "+f.nickname+" (nível "+f.level+", "+f.coins+" moedas)?":"Apagar a partida atual e começar outra?"}),E.jsx("button",{disabled:g,onClick:()=>{b(f??Au(),f?"Partida restaurada.":"Nova partida criada.")},children:"Confirmar"}),E.jsx("button",{onClick:()=>{p(!1),m(null)},children:"Cancelar"})]})]}):E.jsxs("form",{onSubmit:L=>{L.preventDefault(),o.trim()==="42"?(a(!0),u("")):u("Confira a resposta.")},children:[E.jsxs("label",{children:["Área do responsável · Quanto é 6 × 7?",E.jsx("input",{inputMode:"numeric",value:o,onChange:L=>c(L.target.value)})]}),E.jsx("button",{children:"Entrar"})]}),l&&E.jsx("p",{role:"status",children:l})]})})}const HM="/Lucca-Robots-Game/assets/IMG_4581_1780875254934-DkvQlPQk.webp",WM={arrival:"Siga as luzes e fale com Lumi",cell:"Pegue a célula usando a mochila a jato",return:"Leve a célula até Lumi",lit:"Farol aceso! Explore a praça ou vá à Arena."},qc=.43,So=2.7;function jM(i,e,t,n,s,r,a=[]){const o=(h,f,m,v)=>Math.hypot(f-h.x,m-h.z)<h.radius+v,c=(h,f)=>[s,a].some(m=>m.some(v=>i.y<v.top-.001&&i.y+So>v.bottom&&o(v,h,f,qc))),l=wn.clamp(i.x+e,r?-448:-8,r?448:8),u=wn.clamp(i.z+n,r?-448:-11.4,r?448:15);c(l,i.z)||(i.x=l),c(i.x,u)||(i.z=u);const d=i.y+t;if(t<=0){let h=r?.(i.x,i.z)??0;for(const f of[s,a])for(const m of f)i.y>=m.top-.001&&d<=m.top&&o(m,i.x,i.z,qc)&&(h=Math.max(h,m.top));if(d<=h)return i.y=h,"floor"}else{let h=1/0;for(const f of[s,a])for(const m of f)i.y+So<=m.bottom&&d+So>=m.bottom&&o(m,i.x,i.z,qc)&&(h=Math.min(h,m.bottom-So));if(h!==1/0)return i.y=h,"ceiling"}return i.y=d,"air"}function XM(){const i=[],e=[];for(let s=0;s<=10;s++){const r=s/10,a=.94*Math.sin(r*Math.PI*.87)-.32*r,o=(.02+.32*Math.sin(r*Math.PI))*(s%2===0?.72:1);if(i.push(2*r,a-.12*o,-o,2*r,a+.3*o,0,2*r,a-.12*o,o),s<10){const c=s*3;e.push(c,c+1,c+3,c+1,c+4,c+3,c+1,c+2,c+4,c+2,c+5,c+4)}}const n=new Ht;return n.setAttribute("position",new ct(i,3)),n.setIndex(e),n.computeVertexNormals(),n}function qM(i,e){const t=e.clone().sub(i),n=new zn(.92,.13,t.length(),12,1,!0),s=n.getAttribute("position"),r=[];for(let o=0;o<s.count;o++)r.push(1,.93,.56,s.getY(o)>0?.012:.21);n.setAttribute("color",new ct(r,4));const a=new $e(n,new Ot({color:16772523,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ta,side:an,toneMapped:!1}));return a.position.copy(i).lerp(e,.5),a.quaternion.setFromUnitVectors(new z(0,1,0),t.normalize()),a.visible=!1,a}function ZM(){const i=new Tt,e=[],t=J=>new Bi({color:J}),n=J=>new Ot({color:J}),s=t(10143640),r=t(16771784),a=t(2247525),o=t(12033131),c=t(11501653),l=new ri({color:3702687,roughness:.48,metalness:.25}),u=t(3641011),d=t(4759143),h=t(7850370),f=n(6352863),m=n(16767863),v=t(7243676),p=new Ti(1,1,1),g=new Us(1,1,1,2,.2),_=new Vn(1,16,5,0,Math.PI*2,0,Math.PI/2),M=new zn(1,1,1,64),b=XM();d.side=an,h.side=an;const L=new Ko(1,1),w=new zn(1,1,1,12),U=new lr(1);function x(J,_e,ve,X,te,se,Re=se,ge=se){const re=new $e(J,_e);return re.position.set(ve,X,te),re.scale.set(se,Re,ge),re.receiveShadow=!0,i.add(re),re}function P(J,_e,ve,X,te,se){return e.push({x:_e,z:X,radius:te,bottom:ve,top:ve+se}),x(w,J,_e,ve+se/2,X,te,se,te)}x(M,o,0,-.34,0,14.4,.6,17.7),x(M,s,0,-.085,0,14.2,.13,17.5),x(M,r,0,-.15,0,13,.3,17);const S=(J,_e,ve,X)=>{const te=x(new es(J,_e,72),ve,0,X,0,1,1.3076923076923077,1);te.rotation.x=-Math.PI/2};S(12.56,12.92,o,.014),S(12.65,12.8,l,.018),S(8.81,8.87,o,.008),S(6.52,6.6,o,.009);for(let J=0;J<64;J++){const _e=J*Math.PI/32,ve=x(p,o,12.12*Math.sin(_e),.012,15.85*Math.cos(_e),J%4===0?.12:.05,.01,J%4===0?.65:.34);ve.rotation.y=_e}for(const J of[-1,1])for(let _e=0;_e<6;_e++){const ve=J*(14+_e*4.2),X=-24-_e%3*6,te=8+(_e*11+4)%15;e.push({x:ve,z:X,radius:1.95,bottom:0,top:te+.5}),x(w,r,ve,te*.45,X,1.59,te*.9,1.59);for(let Re=0;Re<4;Re++){const ge=te*(.15+Re*.21),re=1.9-.085*Re;x(w,l,ve,ge,X,re-.1,te*.1,re-.1),x(w,r,ve,ge+te*.05,X,re,.17,re),x(w,h,ve,ge+te*.05+.12,X,re-.07,.07,re-.07)}const se=te*.9;x(_,u,ve,se,X,1.58,te+.46-se,1.58),x(w,o,ve,se,X,1.68,.15,1.68)}for(let J=13;J>=2;J-=1.45)x(w,o,0,.01,J,.55,.018,.33),x(w,f,0,.025,J,.35,.014,.18);for(const J of[-1,1]){for(const _e of[-14,-7,0,7,13]){const ve=J*(8.8+Math.cos(_e)*.7);P(a,ve,0,_e,1.3,.24),P(c,ve,.24,_e,.24,2.11).castShadow=!0,x(w,r,ve,.22,_e,1.31,.09,1.31),x(w,s,ve,.27,_e,1.14,.05,1.14);for(let X=0;X<5;X++)x(w,o,ve,.55+X*.38,_e,.252,.055,.252);for(let X=0;X<8;X++){const te=x(b,X%2?h:d,ve,2.35,_e,X%2?1:1.17,1,X%2?.85:1);te.rotation.y=X*Math.PI/4+Math.sin(_e)*.5,te.rotation.z=X%2?.27:.1,te.castShadow=!0}}for(const _e of[-11,5,11])e.push({x:J*5.8,z:_e,radius:.29,bottom:0,top:1.2}),x(U,f,J*5.8,.64,_e,.34,.82,.34).rotation.z=J*.28,x(U,u,J*6.4,.34,_e+.25,.25,.48,.24)}const T=new z(0,0,1.8);e.push({x:T.x,z:T.z,radius:.57,bottom:0,top:1.79}),x(w,o,T.x,.024,T.z,1.12,.048,1.12),x(w,u,T.x,.053,T.z,1.04,.018,1.04);for(const J of[-1,1])x(g,a,J*.24,.23,T.z+.04,.35,.31,.51),x(g,r,J*.24,.17,T.z+.21,.32,.1,.22),x(L,o,J*.49,1.4,T.z,.105,.16,.13);x(g,a,T.x,.77,T.z,.83,.82,.51),x(g,u,T.x,.86,T.z+.22,.67,.54,.16),x(L,m,T.x,.94,T.z+.3,.09,.09,.038),x(g,u,T.x,1.46,T.z,.97,.65,.67),x(g,a,T.x,1.47,T.z+.3,.8,.44,.1);for(const J of[-1,1])x(g,f,J*.18,1.52,T.z+.36,.115,.13,.033);x(g,f,T.x,1.39,T.z+.356,.12,.033,.02),x(g,u,-.51,.85,T.z,.24,.51,.28);const O=x(g,u,.53,1.03,T.z,.25,.56,.28),F=x(U,m,0,2.25,T.z,.19,.25,.19),R=-8.7;P(a,0,0,R,1.83,.8),P(l,0,.8,R,1.12,4.45).castShadow=!0;for(const J of[1.1,2.8,4.7])x(w,r,0,J,R,1.22,.12,1.22);for(const J of[-.48,.48])x(p,f,J,3.1,R+.98,.09,2.25,.07);const C=new Gr({color:11598835,transparent:!0,opacity:.26,shininess:80,depthWrite:!1});x(w,C,0,5.81,R,.84,1.1,.84);for(let J=0;J<6;J++){const _e=J*Math.PI/3;x(w,o,.82*Math.sin(_e),5.81,R+.82*Math.cos(_e),.044,1.1,.044)}const N=x(L,v,0,5.81,R,.48,.52,.48);e.push({x:0,z:R,radius:.86,bottom:5.25,top:6.385}),P(a,0,6.385,R,1.15,.19);const k=x(new Bn(1.33,.05,6,24),m,0,5.68,R,1);k.rotation.x=Math.PI/2;const B=qM(new z(0,5.81,R),new z(5,.1,-13));i.add(B),P(a,-3.5,0,-3.8,1.18,.74),P(u,-3.5,.74,-3.8,1.18,.12),P(a,3.5,0,-3.8,1.18,1.05),P(u,3.5,1.05,-3.8,1.18,.12);const G=x(U,f,0,3.6,-5.6,.46,.77,.46);x(w,u,0,.025,-5.6,1.65,.05,1.65),x(new Bn(1.19,.06,6,24),f,0,.06,-5.6,1).rotation.x=Math.PI/2;const ie=new Set([O,F,G,N,k,B]),le=new Map;for(const J of i.children){if(!(J instanceof $e)||ie.has(J)||Array.isArray(J.material))continue;const _e=[J.geometry.uuid,J.material.uuid,J.castShadow,J.receiveShadow].join("/"),ve=le.get(_e)??[];ve.push(J),le.set(_e,ve)}for(const J of le.values()){if(J.length<2)continue;const _e=J[0],ve=new is(_e.geometry,_e.material,J.length);ve.castShadow=_e.castShadow,ve.receiveShadow=_e.receiveShadow,J.forEach((X,te)=>{X.updateMatrix(),ve.setMatrixAt(te,X.matrix),i.remove(X)}),ve.computeBoundingSphere(),i.add(ve)}function ye(J,_e){F.visible=_e==="arrival"||_e==="return",F.position.y=2.25+Math.sin(J*3)*.17,F.rotation.y=J*1.8,O.rotation.z=F.visible?.55+Math.sin(J*4)*.38:.12,G.visible=_e==="arrival"||_e==="cell",G.rotation.y=J*1.4,G.position.y=3.6+Math.sin(J*2.8)*.18,N.material=_e==="lit"?m:v,k.visible=_e==="lit",B.visible=_e==="lit",k.scale.setScalar(1+Math.sin(J*3)*.09)}return{root:i,npc:T,cell:G,solids:e,update:ye}}const YM=[{id:"dragao",name:"Dragão Mecânico",subtitle:"Fogo e Gelo!",accentHex:"#ff5522",hp:820,description:"Controla chamas e gelo simultaneamente. Fase 2: velocidade e dano dobrados.",weakness:"Ataques temporais e elétricos.",phase2Label:"Fúria Glacial",icon:"dragon"},{id:"raios",name:"Rei dos Raios",subtitle:"Tormenta Elétrica!",accentHex:"#44ddff",hp:1050,description:"Invoca tempestades elétricas e raios em cadeia. Teleporta rapidamente.",weakness:"Ataques de terra e espinhos.",phase2Label:"Sobrecarga Total",icon:"bolt"},{id:"tita",name:"Titã de Ferro",subtitle:"Fortaleza Móvel!",accentHex:"#ffaa22",hp:1350,description:"Blindagem quase impenetrável. Usa canhões de alta potência em área.",weakness:"Chamas e ataques mágicos.",phase2Label:"Modo Assalto",icon:"robot"},{id:"tempo",name:"Devorador do Tempo",subtitle:"Conexão Temporal!",accentHex:"#aa66ff",hp:1650,description:"Manipula o tempo para roubar turnos e congelar heróis. Fase 2: clona ataques.",weakness:"Ataques físicos e fogo.",phase2Label:"Loop Infinito",icon:"swirl"},{id:"final",name:"Boss Final",subtitle:"O Desafio Final!",accentHex:"#44ffcc",hp:2100,description:"O inimigo supremo. Combina todos os poderes dos chefões anteriores.",weakness:"Trabalho em equipe e coragem!",phase2Label:"Forma Final",icon:"skull"}];function $M({onBack:i,regional:e=[]}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#06080e,#0c1424,#060812)"},children:[E.jsx("style",{children:`
        @keyframes bossGlow{0%,100%{box-shadow:0 0 18px var(--ac,#ff5522)66}50%{box-shadow:0 0 36px var(--ac,#ff5522)aa,0 0 60px var(--ac,#ff5522)33}}
        @keyframes bossFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      `}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"},children:Array.from({length:20}).map((t,n)=>E.jsx("div",{style:{position:"absolute",left:`${(n*17+5)%95}%`,top:`${(n*23+8)%90}%`,width:2,height:2,borderRadius:"50%",background:"#ffffff22",boxShadow:"0 0 8px #ffffff44"}},n))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(20px,5vw,30px)",margin:0,background:"linear-gradient(90deg,#ff5522,#ffcc33,#ff5522)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:2},children:[E.jsx(it,{name:"swords"})," CHEFÕES"]}),E.jsx("div",{style:{color:"#888",fontSize:11,marginTop:2},children:"Derrote-os para subir de nível"})]}),E.jsx("div",{style:{width:80}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 80px)"},children:YM.map((t,n)=>{const s=e.includes(n),r=n===4&&![0,1,2,3].every(o=>e.includes(o)),a=!s&&!r;return E.jsxs("div",{style:{width:"clamp(140px,28vw,190px)",borderRadius:16,overflow:"hidden",background:`linear-gradient(160deg,${t.accentHex}18,#06080e)`,border:`2px solid ${a?t.accentHex:s?t.accentHex+"66":"#ffffff15"}`,boxShadow:a?`0 0 24px ${t.accentHex}44`:"0 4px 16px #0006",opacity:r?.5:1,position:"relative",animation:a?"bossFloat 3s ease-in-out infinite":"none"},children:[E.jsxs("div",{style:{height:110,background:`linear-gradient(160deg,${t.accentHex}22,#0a0814)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:60,position:"relative"},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 16px ${t.accentHex})`},children:E.jsx(it,{name:t.icon})}),r&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28},children:E.jsx(it,{name:"lock"})}),s&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:"#22ff8822",border:"1px solid #22ff88",borderRadius:20,padding:"2px 8px",fontSize:9,color:"#22ff88",fontWeight:700},children:[E.jsx(it,{name:"check"})," DERROTADO"]}),a&&E.jsxs("div",{style:{position:"absolute",top:8,right:8,background:`${t.accentHex}22`,border:`1px solid ${t.accentHex}`,borderRadius:20,padding:"2px 8px",fontSize:9,color:t.accentHex,fontWeight:900},children:[E.jsx(it,{name:"swords"})," ATUAL"]})]}),E.jsxs("div",{style:{padding:"10px 12px 14px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:13,marginBottom:2},children:t.name}),E.jsx("div",{style:{color:t.accentHex,fontSize:11,fontWeight:700,marginBottom:6,textShadow:`0 0 8px ${t.accentHex}`},children:t.subtitle}),E.jsx("div",{style:{color:"#999",fontSize:9,lineHeight:1.4,marginBottom:6},children:t.description}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[E.jsx("div",{style:{flex:1,height:3,background:"#111",borderRadius:3,overflow:"hidden"},children:E.jsx("div",{style:{width:`${Math.min(100,t.hp/2100*100)}%`,height:"100%",background:`linear-gradient(90deg,${t.accentHex}88,${t.accentHex})`}})}),E.jsxs("span",{style:{fontSize:9,color:"#666"},children:[t.hp.toLocaleString()," HP"]})]}),E.jsxs("div",{style:{marginTop:6,fontSize:9,color:"#666"},children:[E.jsxs("span",{style:{color:"#ffcc3388"},children:[E.jsx(it,{name:"warning"})," Fraqueza: "]}),t.weakness]})]})]},t.id)})}),E.jsxs("div",{style:{position:"absolute",bottom:8,right:12,fontSize:8,color:"#333",zIndex:1},children:["Ref: ","art disponível"]})]})}const JM=[{id:"centro",name:"Cidade Central",subtitle:"Hub principal da aventura",description:"O coração da cidade biofílica. Torres verdes, passarelas e drones.",color:"#22ff88",accentColor:"#44ffaa",icon:"city",lvl:1,fog:12578549,amb:15398655,tint:"#0e3a18",bounds:{x1:-18,x2:18,z1:-18,z2:18}},{id:"tempo",name:"Torre do Tempo",subtitle:"Domínio do Senhor do Tempo",description:"Relógios gigantes, portais temporais e névoa ciano misteriosa.",color:"#5588ff",accentColor:"#44aaff",icon:"clock",lvl:2,fog:10135768,amb:13819135,tint:"#15183a",bounds:{x1:-70,x2:-18,z1:-70,z2:18}},{id:"vulcao",name:"Distrito Vulcânico",subtitle:"Território do Lança Chamas",description:"Lava, fumaça e robôs de fogo dominam esta zona perigosa.",color:"#ff5522",accentColor:"#ff8844",icon:"mountain",lvl:3,fog:14721120,amb:16767392,tint:"#3a1408",bounds:{x1:-18,x2:70,z1:18,z2:70}},{id:"espaco",name:"Porto Espacial",subtitle:"Base do Ostronauti",description:"Foguetes, cristais e portais galácticos. Gravidade reduzida.",color:"#33ccff",accentColor:"#22ddff",icon:"rocket",lvl:2,fog:9484496,amb:13625087,tint:"#0a2438",bounds:{x1:18,x2:70,z1:-70,z2:-18}},{id:"espinhos",name:"Vale dos Espinhos",subtitle:"Domínio do Espinhoso",description:"Vegetação espinhosa e energia verde pulsante por toda parte.",color:"#88dd33",accentColor:"#66ee44",icon:"leaf",lvl:2,fog:11061360,amb:14545072,tint:"#13320a",bounds:{x1:-70,x2:-18,z1:18,z2:70}},{id:"arcano",name:"Portal Arcano",subtitle:"Santuário do Mágico",description:"Energia mágica roxa permeia o ar. Portais para outras dimensões.",color:"#cc44ff",accentColor:"#aa33ee",icon:"sparkles",lvl:3,fog:10053324,amb:14267391,tint:"#1a0a2a",bounds:{x1:-70,x2:-18,z1:-70,z2:-18}},{id:"arena",name:"Arena Principal",subtitle:"Palco dos Chefões",description:"A grande arena onde os chefões aguardam os desafiantes corajosos.",color:"#ffcc33",accentColor:"#ffaa00",icon:"swords",lvl:5,fog:13672448,amb:16767334,tint:"#2a1a00",bounds:{x1:-10,x2:10,z1:-10,z2:10}}];function KM({onBack:i}){return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060e14,#0a1824,#06100c)"},children:[E.jsx("style",{children:"@keyframes mapPulse{0%,100%{opacity:0.6}50%{opacity:1}}"}),E.jsx("div",{style:{position:"absolute",inset:0,pointerEvents:"none"},children:Array.from({length:16}).map((e,t)=>E.jsx("div",{style:{position:"absolute",left:`${(t*13+3)%94}%`,top:`${(t*19+5)%88}%`,width:3,height:3,borderRadius:"50%",background:"#44ffaa22",boxShadow:"0 0 10px #44ffaa44",animation:`mapPulse ${2+t%3}s ease-in-out ${t*.2}s infinite`}},t))}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer"},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(18px,4.5vw,28px)",margin:0,background:"linear-gradient(90deg,#22ff88,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(it,{name:"map"})," MAPA DA CIDADE"]}),E.jsx("div",{style:{color:"#22ff8888",fontSize:10,letterSpacing:2,textTransform:"uppercase",marginTop:2},children:"Cidade Biofílica · Mundo Aberto"})]}),E.jsx("div",{style:{width:80}})]}),E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"14px 12px",display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",overflowY:"auto",maxHeight:"calc(100vh - 82px)"},children:[JM.map(e=>E.jsxs("div",{style:{width:"clamp(140px,26vw,185px)",borderRadius:14,overflow:"hidden",background:`linear-gradient(160deg,${e.color}18,#06080e)`,border:`1.5px solid ${e.color}55`,boxShadow:"0 4px 16px #0006",transition:"transform 0.18s",cursor:"default"},children:[E.jsxs("div",{style:{height:90,background:`linear-gradient(160deg,${e.tint},${e.color}22)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",fontSize:48},children:[E.jsx("span",{style:{filter:`drop-shadow(0 0 12px ${e.color})`},children:E.jsx(it,{name:e.icon})}),E.jsxs("div",{style:{position:"absolute",bottom:6,left:8,right:8,background:"#000a",borderRadius:6,padding:"2px 6px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsxs("span",{style:{fontSize:8,color:e.color,fontWeight:700},children:["Nv. ",e.lvl,"+"]}),E.jsx("span",{style:{fontSize:7,color:"#888"},children:"Explorar →"})]})]}),E.jsxs("div",{style:{padding:"8px 10px 12px"},children:[E.jsx("div",{style:{color:"#fff",fontWeight:900,fontSize:12,marginBottom:2},children:e.name}),E.jsx("div",{style:{color:e.color,fontSize:9,fontWeight:700,marginBottom:4},children:e.subtitle}),E.jsx("div",{style:{color:"#888",fontSize:8,lineHeight:1.4},children:e.description})]})]},e.id)),E.jsxs("div",{style:{width:"100%",maxWidth:400,borderRadius:16,overflow:"hidden",background:"linear-gradient(160deg,#0a1a24,#060e14)",border:"1px solid #22ff8833",padding:"16px",marginTop:4},children:[E.jsx("div",{style:{textAlign:"center",marginBottom:12},children:E.jsx("div",{style:{color:"#22ff88",fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase"},children:"Mapa Geral da Cidade"})}),E.jsxs("div",{style:{position:"relative",height:180,background:"#0a1a14",borderRadius:12,border:"1px solid #22ff8822",overflow:"hidden"},children:[[{id:"centro",x:50,y:50,color:"#22ff88",label:"Centro"},{id:"tempo",x:20,y:25,color:"#44aaff",label:"Tempo"},{id:"vulcao",x:70,y:75,color:"#ff5522",label:"Vulcão"},{id:"espaco",x:78,y:22,color:"#33ccff",label:"Espaço"},{id:"espinhos",x:25,y:72,color:"#88dd33",label:"Espinhos"},{id:"arcano",x:18,y:50,color:"#cc44ff",label:"Arcano"},{id:"arena",x:50,y:50,color:"#ffcc33",label:"Arena"}].map(e=>E.jsxs("div",{style:{position:"absolute",left:`${e.x}%`,top:`${e.y}%`,transform:"translate(-50%,-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[E.jsx("div",{style:{width:12,height:12,borderRadius:"50%",background:e.color,boxShadow:`0 0 8px ${e.color}`,border:"1.5px solid #fff4"}}),E.jsx("div",{style:{fontSize:7,color:e.color,fontWeight:700,textShadow:"0 1px 2px #000",whiteSpace:"nowrap"},children:e.label})]},e.id)),E.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%"},xmlns:"http://www.w3.org/2000/svg",children:[E.jsx("line",{x1:"50%",y1:"50%",x2:"20%",y2:"25%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"70%",y2:"75%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"78%",y2:"22%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"25%",y2:"72%",stroke:"#22ff8833",strokeWidth:"1"}),E.jsx("line",{x1:"50%",y1:"50%",x2:"18%",y2:"50%",stroke:"#22ff8833",strokeWidth:"1"})]})]})]})]})]})}const QM=[{label:`ATAQUE
BÁSICO`,key:0,icon:"fist"},{label:`HABILIDADE
ESPECIAL`,key:1,icon:"sparkles"},{label:"ULTIMATE",key:2,icon:"impact"}];function eb({onBack:i}){const e=Fh.map(t=>Lo[t]);return E.jsxs("div",{className:"game-themed-screen",style:{position:"fixed",inset:0,overflow:"hidden",fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(160deg,#060814,#0a1028,#060a18)"},children:[E.jsxs("div",{style:{position:"relative",zIndex:2,padding:"12px 16px 0",display:"flex",alignItems:"center",gap:10},children:[E.jsx("button",{onClick:i,style:{padding:"7px 14px",borderRadius:9,border:"1px solid #ffffff33",background:"#0008",color:"#fff",fontSize:13,cursor:"pointer",flexShrink:0},children:"← Voltar"}),E.jsxs("div",{style:{flex:1,textAlign:"center"},children:[E.jsxs("h1",{style:{fontFamily:"Georgia,serif",fontSize:"clamp(16px,4vw,26px)",margin:0,background:"linear-gradient(90deg,#cc44ff,#44aaff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontWeight:900,letterSpacing:1},children:[E.jsx(it,{name:"bolt"})," PODERES & HABILIDADES"]}),E.jsx("div",{style:{color:"#aa66ff88",fontSize:10,marginTop:2},children:"Cada robô com seus poderes únicos"})]}),E.jsx("div",{style:{width:80,flexShrink:0}})]}),E.jsx("div",{style:{position:"relative",zIndex:2,overflowX:"auto",overflowY:"auto",maxHeight:"calc(100vh - 70px)",padding:"12px"},children:E.jsxs("table",{style:{borderCollapse:"separate",borderSpacing:4,minWidth:"max-content",margin:"0 auto"},children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{style:{width:90,minWidth:80,background:"transparent"}}),e.map(t=>E.jsxs("th",{style:{width:100,minWidth:90,background:`linear-gradient(160deg,${t.primaryColor}22,#0a0814)`,border:`1.5px solid ${t.accentColor}44`,borderRadius:10,padding:"8px 6px",verticalAlign:"top"},children:[E.jsx("div",{style:{width:48,height:56,borderRadius:8,overflow:"hidden",margin:"0 auto 4px",border:`1.5px solid ${t.accentColor}55`,boxShadow:`0 0 12px ${t.accentColor}44`},children:E.jsx("img",{src:t.thumbnail,alt:t.name,style:{width:"100%",height:"130%",objectFit:"cover",objectPosition:"top"}})}),E.jsx("div",{style:{color:"#fff",fontSize:9,fontWeight:900,textAlign:"center",lineHeight:1.2},children:t.name.toUpperCase()}),E.jsx("div",{style:{color:t.accentColor,fontSize:7,fontWeight:700,textAlign:"center",marginTop:2,background:`${t.accentColor}22`,borderRadius:4,padding:"1px 3px"},children:t.rarityLabel})]},t.id))]})}),E.jsxs("tbody",{children:[QM.map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a0a2a,#0a0814)",border:"1px solid #aa66ff33",borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(it,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:"#aa66ff",fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>{const s=n.skills[t.key];return E.jsxs("td",{style:{background:`linear-gradient(160deg,${n.primaryColor}11,#06080e)`,border:`1px solid ${n.accentColor}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:22,marginBottom:4,filter:`drop-shadow(0 0 6px ${n.accentColor})`},children:E.jsx(it,{name:s.icon})}),E.jsx("div",{style:{color:n.accentColor,fontSize:8,fontWeight:700,marginBottom:2},children:s.name}),E.jsx("div",{style:{color:"#888",fontSize:7,lineHeight:1.3},children:s.desc})]},n.id)})]},t.key)),[{label:`VITÓRIA
(POSE)`,icon:"trophy",color:"#ffcc33"},{label:`DERROTA
(POSE)`,icon:"defeat",color:"#ff4444"}].map(t=>E.jsxs("tr",{children:[E.jsxs("td",{style:{background:"linear-gradient(160deg,#1a1200,#0a0a0a)",border:`1px solid ${t.color}33`,borderRadius:10,padding:"10px 8px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{fontSize:20,marginBottom:4},children:E.jsx(it,{name:t.icon})}),E.jsx("div",{style:{fontSize:8,color:t.color,fontWeight:900,letterSpacing:1,whiteSpace:"pre-line",lineHeight:1.3},children:t.label})]}),e.map(n=>E.jsxs("td",{style:{background:`linear-gradient(160deg,${t.color}08,#06080e)`,border:`1px solid ${t.color}22`,borderRadius:10,padding:"8px 6px",textAlign:"center",verticalAlign:"middle"},children:[E.jsx("div",{style:{width:44,height:50,borderRadius:7,overflow:"hidden",margin:"0 auto",border:`1px solid ${n.accentColor}33`,boxShadow:`0 0 8px ${n.accentColor}22`},children:E.jsx("img",{src:n.thumbnail,alt:n.name,style:{width:"100%",height:"120%",objectFit:"cover",objectPosition:"top",filter:`grayscale(${t.label.includes("DERROTA")?.7:0}) brightness(${t.label.includes("DERROTA")?.6:1.1})`}})}),E.jsx("div",{style:{color:"#666",fontSize:7,marginTop:3},children:E.jsx(it,{name:t.icon})})]},n.id))]},t.label))]})]})})]})}const Xf={espinhoso:{name:"Espinhoso",color:2263091,glow:"#44ff88",role:"Defensor",power:"Barreira Espinhosa",s1:"bolt",s2:"impact"},senhorTempo:{name:"Senhor do Tempo",color:1718922,glow:"#44aaff",role:"Manipulador",power:"Manipulação Temporal",s1:"clock",s2:"pause"},ostronauti:{name:"Ostronauti",color:2250188,glow:"#22ddff",role:"Ofensivo",power:"Propulsor Galáctico",s1:"orbit",s2:"impact"},martelaca:{name:"Martelaça",color:14527010,glow:"#ffdd44",role:"Guerreiro",power:"Impacto Sísmico",s1:"hammer",s2:"settings"},lancaChamas:{name:"Lança Chamas",color:13378048,glow:"#ff6600",role:"Especialista",power:"Chuva de Fogo",s1:"flame",s2:"mountain"},cabecaDura:{name:"Cabeça Dura",color:3364283,glow:"#55aaff",role:"Tanque",power:"Escudo Impenetrável",s1:"shield",s2:"bolt"},magico:{name:"Mágico",color:7807658,glow:"#cc44ff",role:"Conjurador",power:"Esferas de Energia",s1:"sparkles",s2:"wind"}},Io=i=>Math.floor(55*Math.pow(i,1.45)),Rh=[{id:"comum",name:"Comum",color:13421772,hex:"#cccccc",w:55,m:1},{id:"magico",name:"Mágico",color:5609983,hex:"#5599ff",w:26,m:1.7},{id:"raro",name:"Raro",color:16763955,hex:"#ffcc33",w:13,m:2.6},{id:"excelente",name:"Excelente",color:3407769,hex:"#33ff99",w:5,m:3.8},{id:"lendario",name:"Lendário",color:16733593,hex:"#ff5599",w:1,m:6}],Ph=["Garra de Plasma","Canhão Iônico","Espinho de Aço","Martelo Quântico","Lâmina de Fogo","Cetro Arcano","Foguete de Combate","Lança Espiral"],Ih=["Placa de Nanobô","Escudo Biofílico","Casco Reforçado","Armadura Espinhosa","Veste de Chamas","Casaco Temporal","Traje Espacial","Blindagem Verde"];function Zc(i,e){const t=e?Rh.slice(2):Rh,n=t.reduce((u,d)=>u+d.w,0);let s=Math.random()*n;const r=t.find(u=>s<u.w?!0:(s-=u.w,!1))||t[0],a=Math.random()<.5,o=Math.max(4,Math.floor(i*1.8*r.m)),c=Math.random()<.3?Math.floor(Math.random()*5)+1:0,l=o+c*Math.ceil(o*.2);return{uid:Math.random().toString(36).slice(2),slot:a?"arma":"armadura",name:(a?Ph:Ih)[Math.floor(Math.random()*(a?Ph.length:Ih.length))],rarity:r.id,rarityColor:r.color,rarityHex:r.hex,plus:c,atk:a?l:0,def:a?0:l,lvl:i}}function Zo(i){return 2*(i?.atk??0)}function tb(i,e){return i+Zo(e)}const nb=[{id:"centro",name:"Cidade Central",fog:12578549,amb:15398655,bounds:{x1:-18,x2:18,z1:-18,z2:18},lvl:1,color:"#22ff88",tint:"#0e3a18"},{id:"tempo",name:"Torre do Tempo",fog:10135768,amb:13819135,bounds:{x1:-70,x2:-18,z1:-70,z2:18},lvl:2,color:"#5588ff",tint:"#15183a"},{id:"vulcao",name:"Distrito Vulcânico",fog:14721120,amb:16767392,bounds:{x1:-18,x2:70,z1:18,z2:70},lvl:3,color:"#ff5522",tint:"#3a1408"},{id:"espaco",name:"Porto Espacial",fog:9484496,amb:13625087,bounds:{x1:18,x2:70,z1:-70,z2:-18},lvl:2,color:"#33ccff",tint:"#0a2438"},{id:"espinhos",name:"Vale dos Espinhos",fog:11061360,amb:14545072,bounds:{x1:-70,x2:-18,z1:18,z2:70},lvl:2,color:"#88dd33",tint:"#13320a"}],ib={id:"wild",name:"Território Selvagem",fog:12578549,amb:15398655,lvl:1,color:"#aaffcc",tint:"#0e2a18"};function Lh(i,e){return nb.find(t=>i>=t.bounds.x1&&i<=t.bounds.x2&&e>=t.bounds.z1&&e<=t.bounds.z2)||ib}const Yc=[{text:"Derrote 3 inimigos",type:"kill",target:3,rew:{exp:60,zen:40}},{text:"Colete 3 itens",type:"item",target:3,rew:{exp:80,zen:55}},{text:"Explore a Torre do Tempo",type:"zone",target:"tempo",rew:{exp:100,zen:80}},{text:"Derrote 8 inimigos",type:"kill",target:8,rew:{exp:150,zen:100}},{text:"Explore o Dist. Vulcânico",type:"zone",target:"vulcao",rew:{exp:120,zen:90}},{text:"Acumule 300 Zen",type:"zen",target:300,rew:{exp:90,zen:20}},{text:"Explore o Porto Espacial",type:"zone",target:"espaco",rew:{exp:100,zen:80}},{text:"Colete 6 itens",type:"item",target:6,rew:{exp:160,zen:120}},{text:"Derrote 15 inimigos",type:"kill",target:15,rew:{exp:280,zen:180}}],qf=i=>new ut(i);function qn(i,e={}){const t=new Gr({color:i,shininess:e.shin??34,specular:e.spec??2763306});return e.emissive!==void 0&&(t.emissive=qf(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),t}function Li(i,e={}){const t=new Bi({color:i});return e.emissive!==void 0&&(t.emissive=qf(e.emissive),t.emissiveIntensity=e.emissiveIntensity??1),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}function un(i,e={}){const t=new Ot({color:i,toneMapped:!1});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1),e.side!==void 0&&(t.side=e.side),e.map&&(t.map=e.map),t}const bt=(i,e,t)=>new Ti(i,e,t),si=(i,e,t,n=12)=>new zn(i,e,t,n),Yt=(i,e=12,t=12)=>new Vn(i,e,t),Ba=(i,e,t=12)=>new us(i,e,t),Zf=(i,e,t=8,n=16)=>new Bn(i,e,t,n);function qe(i,e,t,n,s,r=0,a=0,o=0){const c=new $e(i,e);return c.position.set(t,n,s),c.rotation.set(r,a,o),c.castShadow=!0,c}function hn(i=0,e=0,t=0){const n=new Tt;return n.position.set(i,e,t),n}function sb(i){const e=new Tt,t=qn(i,{emissive:16711680,emissiveIntensity:0,shin:40}),n=qn(1118481),s=un(16729122);e.add(qe(bt(.9,1.05,.55),t,0,1.52,0)),e.add(qe(bt(.78,.36,.5),n,0,1,0));const r=hn(0,2.35,0);e.add(r),r.add(qe(bt(.62,.58,.58),t,0,0,0)),r.add(qe(Yt(.1,8,8),s,-.15,.04,.3)),r.add(qe(Yt(.1,8,8),s,.15,.04,.3)),r.add(qe(si(.04,.04,.28,6),n,0,.38,0)),r.add(qe(Yt(.06,6,6),s,0,.54,0));const a=hn(-.66,2,0);e.add(a),a.add(qe(bt(.24,.84,.24),t,0,-.42,0)),a.add(qe(bt(.28,.28,.28),n,0,-.92,0));const o=hn(.66,2,0);e.add(o),o.add(qe(bt(.24,.84,.24),t,0,-.42,0)),o.add(qe(bt(.28,.28,.28),n,0,-.92,0));const c=hn(-.26,.95,0);e.add(c),c.add(qe(bt(.3,.9,.3),n,0,-.45,0)),c.add(qe(bt(.36,.18,.5),qn(2236979),0,-.95,.07));const l=hn(.26,.95,0);return e.add(l),l.add(qe(bt(.3,.9,.3),n,0,-.45,0)),l.add(qe(bt(.36,.18,.5),qn(2236979),0,-.95,.07)),e.userData={parts:{head:r,armL:a,armR:o,legL:c,legR:l},bodyMat:t},e}function rb(){const i=new Tt,e=qn(3054138,{shin:70}),t=qn(1597474),n=un(16733474),s=un(16763938);for(let d=0;d<6;d++){const h=new $e(Yt(.9-d*.08,10,10),d%2?t:e);h.position.set(Math.sin(d*.7)*1.2,2.2+Math.sin(d*.9)*.5,-d*1.1),h.castShadow=!0,i.add(h)}const r=hn(0,3,1.2);i.add(r),r.add(qe(si(.5,.7,1.4,8),e,0,0,0,.5,0,0));const a=hn(0,3.7,2.2);i.add(a),a.add(qe(bt(1,.7,1.4),e,0,0,0)),a.add(qe(bt(.9,.4,.7),t,0,-.25,.7)),a.add(qe(Ba(.18,.7,6),t,-.35,.5,-.2,0,0,-.3)),a.add(qe(Ba(.18,.7,6),t,.35,.5,-.2,0,0,.3)),a.add(qe(Yt(.16,8,8),s,-.3,.15,.4)),a.add(qe(Yt(.16,8,8),s,.3,.15,.4)),a.add(qe(Yt(.3,8,8),n,0,-.2,.95));const o=hn(-.7,3,-.5);i.add(o);const c=qe(bt(.1,2.6,3.4),un(13378048,{transparent:!0,opacity:.78}),-1.3,0,0);c.castShadow=!1,o.add(c);const l=hn(.7,3,-.5);i.add(l);const u=qe(bt(.1,2.6,3.4),un(13378048,{transparent:!0,opacity:.78}),1.3,0,0);u.castShadow=!1,l.add(u);for(const d of[-.6,.6]){const h=hn(d,1.4,.4);i.add(h),h.add(qe(si(.28,.34,1.4,8),t,0,-.6,0)),h.add(qe(bt(.5,.2,.7),t,0,-1.3,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:6.2,wingsL:o,wingsR:l,fireOrb:a.children[a.children.length-1]},i}function ab(){const i=new Tt,e=qn(10465496,{shin:110,spec:11184810}),t=qn(3368652),n=un(5627391),s=qn(12303291,{shin:120,spec:13421772});i.add(qe(bt(1.4,1.8,.9),e,0,3,0));const r=qe(Yt(.42,12,12),n,0,3.1,.5);i.add(r),i.add(qe(bt(1.7,.5,1),t,0,3.9,0)),i.add(qe(Yt(.5,10,10),t,-.95,3.7,0)),i.add(qe(Yt(.5,10,10),t,.95,3.7,0));const a=hn(0,4.9,0);i.add(a);for(let d=0;d<6;d++){const h=d/6*Math.PI*2;a.add(qe(Ba(.12,1,4),n,Math.cos(h)*.5,.4,Math.sin(h)*.5,Math.cos(h)*.4,0,-Math.sin(h)*.4))}const o=hn(0,4.35,0);i.add(o),o.add(qe(Yt(.5,12,12),e,0,0,0)),o.add(qe(Yt(.1,8,8),n,-.18,.05,.4)),o.add(qe(Yt(.1,8,8),n,.18,.05,.4));const c=d=>{const h=hn(d*1,3.7,0);i.add(h);for(let f=0;f<7;f++){const m=new $e(Zf(.3,.07,6,12),s);m.rotation.x=Math.PI/2,m.position.y=-f*.26,h.add(m)}return h.add(qe(Yt(.4,10,10),t,0,-2,0)),h},l=c(-1),u=c(1);for(const d of[-.4,.4]){const h=hn(d,1.9,0);i.add(h),h.add(qe(si(.32,.32,1.8,8),e,0,-.9,0)),h.add(qe(bt(.6,.25,.8),t,0,-1.85,.1))}return i.scale.set(1.5,1.5,1.5),i.userData={headY:7.6,core:r,crown:a,armL:l,armR:u},i}function ob(){const i=new Tt,e=qn(9079446,{shin:50,spec:6710886}),t=qn(3816004),n=un(16755234);i.add(qe(bt(2.2,2,1.4),e,0,3.2,0)),i.add(qe(bt(2.4,.6,1.5),t,0,4.1,0)),i.add(qe(bt(1,1,1.5),e,-1.5,4,0)),i.add(qe(bt(1,1,1.5),e,1.5,4,0));const s=qe(Yt(.5,12,12),n,0,3.3,.7);i.add(s);const r=hn(0,4.7,0);i.add(r),r.add(qe(bt(.9,.8,.9),e,0,0,0)),r.add(qe(bt(.7,.18,.1),n,0,.05,.45));const a=l=>{const u=hn(l*1.6,4,0);return i.add(u),u.add(qe(bt(.7,1.8,.7),e,0,-.9,0)),u.add(qe(bt(1,.9,1),t,0,-2,0)),u.add(qe(bt(1.05,.3,1.05),n,0,-2.45,0)),u},o=a(-1),c=a(1);for(const l of[-.7,.7]){const u=hn(l,2,0);i.add(u),u.add(qe(bt(.8,2,.9),e,0,-1,0)),u.add(qe(bt(1,.4,1.2),t,0,-2.05,.15))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8.2,core:s,armL:o,armR:c},i}function cb(){const i=new Tt,e=qn(4876922,{shin:60}),t=qn(6961802),n=un(11167487),s=un(16763972),r=hn(0,3.4,0);i.add(r),r.add(qe(si(1.4,1.4,.4,20),e,0,0,0,Math.PI/2,0,0)),r.add(qe(si(1.45,1.45,.1,20),s,0,0,.22,Math.PI/2,0,0));const a=qe(bt(.12,.9,.06),n,0,.4,.3);r.add(a);const o=qe(bt(.1,1.2,.05),s,0,.5,.32);r.add(o),r.add(qe(Yt(.35,10,10),n,0,0,.45));for(let c=0;c<6;c++){const l=c/6*Math.PI*2,u=hn(Math.cos(l)*1,-.6,Math.sin(l)*1);r.add(u);for(let d=0;d<4;d++)u.add(qe(si(.18-d*.03,.15-d*.03,.6,6),t,Math.sin(d)*.2,-d*.55,Math.cos(d)*.2))}for(let c=0;c<3;c++){const l=c/3*Math.PI*2;r.add(qe(Zf(.4,.12,6,10),s,Math.cos(l)*2,Math.sin(l*1.5)*.6,Math.sin(l)*2,Math.PI/2,0,0))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:7,clockHands:[a,o],hover:!0,core:r.children[4]},i}function lb(){const i=new Tt,e=qn(1450524,{shin:80,spec:3364164}),t=qn(923668),n=un(4521932);i.add(qe(bt(1.5,2,.9),e,0,3.2,0));const s=qe(Yt(.5,14,14),n,0,3.3,.5);i.add(s),i.add(qe(bt(1.9,.6,1.1),t,0,4.2,0)),i.add(qe(Yt(.55,10,10),t,-1.05,4,0)),i.add(qe(Yt(.55,10,10),t,1.05,4,0));const r=hn(0,4.6,0);i.add(r),r.add(qe(Yt(.5,12,12),e,0,0,0)),r.add(qe(Ba(.5,.8,8),t,0,.5,0)),r.add(qe(Yt(.12,8,8),n,-.2,.05,.4)),r.add(qe(Yt(.12,8,8),n,.2,.05,.4));const a=l=>{const u=hn(l*.8,3.9,-.4);i.add(u);const d=qe(bt(.12,3.2,2),t,l*1.6,0,0);d.castShadow=!1,u.add(d);const h=qe(bt(.14,3.4,.12),n,l*2.6,0,0);return h.castShadow=!1,u.add(h),u},o=a(-1),c=a(1);for(const l of[-.45,.45]){const u=hn(l,2,0);i.add(u),u.add(qe(si(.34,.34,2,8),e,0,-1,0)),u.add(qe(bt(.6,.3,.9),t,0,-2.05,.1))}return i.scale.set(1.6,1.6,1.6),i.userData={headY:8,core:s,wingsL:o,wingsR:c},i}const $c=[{name:"Dragão Mecânico",sub:"Fogo e Gelo!",build:rb,hp:820,accent:16733474,accentHex:"#ff5522"},{name:"Rei dos Raios",sub:"Tormenta Elétrica!",build:ab,hp:1050,accent:4513279,accentHex:"#44ddff"},{name:"Titã de Ferro",sub:"Fortaleza Móvel!",build:ob,hp:1350,accent:16755234,accentHex:"#ffaa22"},{name:"Devorador do Tempo",sub:"Conexão Temporal!",build:cb,hp:1650,accent:11167487,accentHex:"#aa66ff"},{name:"Boss Final",sub:"O Desafio Final!",build:lb,hp:2100,accent:4521932,accentHex:"#44ffcc"}];function ub(){const i=document.createElement("canvas");i.width=16,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);return t.addColorStop(0,"#1a6fc4"),t.addColorStop(.45,"#4aa8e8"),t.addColorStop(.75,"#9fd8f2"),t.addColorStop(1,"#dff3fb"),e.fillStyle=t,e.fillRect(0,0,16,256),new Yr(i)}function db(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#2f6e34",e.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const s=40+Math.random()*90;e.fillStyle=`rgba(${22+Math.random()*30},${s+12},${18+Math.random()*28},0.5)`,e.fillRect(Math.random()*256,Math.random()*256,Math.floor(Math.random()*4)+1,Math.floor(Math.random()*4)+1)}for(let n=0;n<40;n++)e.fillStyle="rgba(120,220,120,0.10)",e.beginPath(),e.arc(Math.random()*256,Math.random()*256,4+Math.random()*10,0,Math.PI*2),e.fill();const t=new Yr(i);return t.wrapS=t.wrapT=Is,t.repeat.set(22,22),t.colorSpace=Pn,t}function hb(){const i=document.createElement("canvas");i.width=64,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fd0e8"),t.addColorStop(1,"#5a8fb0"),e.fillStyle=t,e.fillRect(0,0,64,128);for(let s=0;s<16;s++)for(let r=0;r<6;r++)e.fillStyle=Math.random()<.5?"rgba(220,245,255,0.85)":"rgba(40,70,90,0.7)",e.fillRect(4+r*10,4+s*7.5,7,5.5);e.fillStyle="rgba(40,170,70,0.4)";for(let s=0;s<22;s++)e.fillRect(Math.random()*64,Math.random()*128,3+Math.random()*8,3+Math.random()*16);const n=new Yr(i);return n.wrapS=n.wrapT=Is,n.colorSpace=Pn,n}function fb(){const i=document.createElement("canvas");i.width=32,i.height=64;const e=i.getContext("2d");e.fillStyle="#bfe8ff",e.fillRect(0,0,32,64);for(let n=0;n<40;n++)e.fillStyle=`rgba(255,255,255,${.2+Math.random()*.4})`,e.fillRect(Math.random()*32,Math.random()*64,1+Math.random()*2,4+Math.random()*10);const t=new Yr(i);return t.wrapS=t.wrapT=Is,t}function pb(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,i),n.addColorStop(.4,i.replace(")",",0.5)").replace("rgb","rgba")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new Yr(e)}function mb({clsId:i,inputRef:e,hudRef:t,overlayRef:n,sizeRef:s,qualityRef:r,plazaMode:a,progress:o,onProgress:c}){const l=et.useRef(null);return et.useEffect(()=>{const u=l.current,d=u.clientWidth,h=u.clientHeight;s.current={w:d,h};const f=o.current,m=a?"plaza":"arena",v=new jv({antialias:!0,powerPreference:"high-performance"});v.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),v.setSize(d,h),v.shadowMap.enabled=!0,v.shadowMap.type=Ma,v.outputColorSpace=Pn,v.toneMapping=eu,v.toneMappingExposure=1.18,u.appendChild(v.domElement),v.domElement.style.display="block";const p=new W0;p.fog=new hu(12578549,a?.0019:.0078);const g=new $e(new Vn(a?900:200,16,16),new Ot({map:a?sM():ub(),toneMapped:!a,side:Zn,fog:!1,depthWrite:!1}));p.add(g);const _=new $0(new sf({map:pb("rgb(255,250,220)"),color:16774360,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,blending:Ta,toneMapped:!1}));_.scale.set(60,60,1),_.position.set(60,80,-90),p.add(_);const M=new hi(56,d/h,.1,a?1400:320),b=new Wm(a?16774363:14479359,a?7911087:3495466,a?1.28:1.05);p.add(b);const L=new qm(16773850,a?1.7:1.35);L.position.set(30,46,22),L.castShadow=!0,L.shadow.mapSize.set(1024,1024);const w=L.shadow.camera,U=a?18:32;w.left=-U,w.right=U,w.top=U,w.bottom=-U,w.near=1,w.far=120,L.shadow.bias=-4e-4,L.shadow.normalBias=.025,p.add(L,L.target);const x=new Tt;p.add(x);const P=[],S=[],T=[];let O;if(!a){const ne=new $e(new Ui(160,160),new Bi({map:db()}));ne.rotation.x=-Math.PI/2,ne.receiveShadow=!0,x.add(ne);const oe=new Bi({color:2106414}),st=new $e(new Ui(160,10),oe);st.rotation.x=-Math.PI/2,st.position.y=.01,st.receiveShadow=!0,x.add(st);const de=new $e(new Ui(10,160),oe);de.rotation.x=-Math.PI/2,de.position.y=.01,de.receiveShadow=!0,x.add(de);const He=un(3407769);for(let ot=-70;ot<=70;ot+=9){const Ut=new $e(bt(3.6,.05,.4),He);Ut.position.set(ot,.045,0),x.add(Ut);const Vt=new $e(bt(.4,.05,3.6),He);Vt.position.set(0,.045,ot),x.add(Vt)}for(const ot of[-5.2,5.2]){const Ut=new $e(bt(160,.05,.16),un(5636027));Ut.position.set(0,.045,ot),x.add(Ut)}for(const ot of[-5.2,5.2]){const Ut=new $e(bt(.16,.05,160),un(5636027));Ut.position.set(ot,.045,0),x.add(Ut)}for(let ot=0;ot<2;ot++){const Ut=new $e(new es(8+ot*2.2,8.3+ot*2.2,48),un(3407786,{transparent:!0,opacity:.8,side:an}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,x.add(Ut)}const Ae=hb(),ft=(ot,Ut,Vt)=>{const pn=Ae.clone();pn.needsUpdate=!0,pn.repeat.set(2,Math.round(Vt/8));const tn=new $e(bt(6,Vt,6),new Gr({map:pn,shininess:60,specular:new ut(3364198),emissive:new ut(662050),emissiveIntensity:.4}));tn.position.set(ot,Vt/2,Ut),tn.castShadow=!0,tn.receiveShadow=!0,x.add(tn);for(let ln=0;ln<6;ln++){const ei=new $e(Yt(.6+Math.random()*.6,6,6),Li(3050038));ei.position.set(ot+(Math.random()-.5)*6,Math.random()*Vt,Ut+(Math.random()-.5)*6),ei.castShadow=!1,x.add(ei)}const sn=new $e(Yt(3.2,10,8),Li(3045936,{emissive:1195542,emissiveIntensity:.5}));sn.scale.set(1,.5,1),sn.position.set(ot,Vt+.5,Ut),sn.castShadow=!0,x.add(sn);const cn=fb(),mn=new $e(new Ui(2.2,Vt*.8),new Ot({map:cn,transparent:!0,opacity:.6,depthWrite:!1}));mn.position.set(ot+3.05,Vt*.42,Ut),mn.rotation.y=Math.PI/2,x.add(mn),S.push(cn),P.push({x:ot,z:Ut,r:4.2})};ft(-26,-26,30),ft(26,-26,26),ft(-26,26,24),ft(26,26,28);const ht=[3822178,4868714,3826258,5392954,3820146];for(const ot of[-46,-40,40,46])for(const Ut of[-46,-40,40,46])if(Math.random()<.7){const Vt=5+Math.random()*4,pn=5+Math.random()*4,tn=7+Math.random()*16,sn=ot+(Math.random()*4-2),cn=Ut+(Math.random()*4-2),mn=new $e(bt(Vt,tn,pn),Li(ht[Math.floor(Math.random()*5)]));mn.position.set(sn,tn/2,cn),mn.castShadow=!0,mn.receiveShadow=!0,x.add(mn);for(let ln=0;ln<3;ln++){const ei=new $e(Yt(.5+Math.random()*.4,6,6),Li(3050038));ei.position.set(sn+(Math.random()-.5)*Vt,Math.random()*tn,cn+(Math.random()-.5)*pn),ei.castShadow=!1,x.add(ei)}P.push({x:sn,z:cn,r:Math.max(Vt,pn)/2})}const $t=(ot,Ut)=>{const Vt=new Tt,pn=new $e(si(.5,.95,18,8),Li(2364681));pn.position.y=9,pn.castShadow=!0,Vt.add(pn);const tn=new $e(si(7.5,5.5,1.1,14),Li(3041822,{emissive:1195540,emissiveIntensity:.5}));tn.position.y=18,tn.castShadow=!0,Vt.add(tn);for(let cn=0;cn<6;cn++){const mn=cn/6*Math.PI*2,ln=new $e(Yt(1.5,8,8),Li(3777314,{emissive:1534746,emissiveIntensity:.6}));ln.position.set(Math.cos(mn)*5.5,18+Math.sin(mn*2)*.8,Math.sin(mn)*5.5),ln.castShadow=!0,Vt.add(ln)}const sn=new $e(si(7.7,5.7,.2,14),un(4521864,{transparent:!0,opacity:.25,side:an}));sn.position.y=17.4,Vt.add(sn);for(let cn=0;cn<10;cn++){const mn=cn/10*Math.PI*2,ln=4+Math.random()*2,ei=2.5+Math.random()*4,Hs=new $e(si(.05,.03,ei,4),Li(2783766));Hs.castShadow=!1,Hs.position.set(Math.cos(mn)*ln,18-ei/2,Math.sin(mn)*ln),Vt.add(Hs)}Vt.position.set(ot,0,Ut),x.add(Vt),P.push({x:ot,z:Ut,r:2.2}),T.push(tn)};for(const ot of[[-44,10],[44,-10],[-10,44],[10,-44],[-40,-40],[40,40],[0,54],[0,-54]])$t(ot[0],ot[1]);const nn=(ot,Ut,Vt)=>{const pn=un(Vt,{transparent:!0,opacity:.92}),tn=new Tt;for(let sn=0;sn<5;sn++){const cn=1+Math.random()*2.4,mn=.16+Math.random()*.2,ln=new $e(Ba(mn,cn,6),pn);ln.position.set((Math.random()-.5)*2,cn/2,(Math.random()-.5)*2),ln.rotation.z=(Math.random()-.5)*.35,tn.add(ln)}tn.position.set(ot,0,Ut),x.add(tn),P.push({x:ot,z:Ut,r:1.1})};for(const ot of[[-14,28],[14,-28],[28,14],[-28,-14]])nn(ot[0],ot[1],5627391);for(const ot of[[-44,42],[-52,50]])nn(ot[0],ot[1],5601279);for(const ot of[[44,44],[52,32]])nn(ot[0],ot[1],16733491);for(const ot of[[44,-44],[52,-32]])nn(ot[0],ot[1],3399167);for(const ot of[[-44,-44],[-52,-32]])nn(ot[0],ot[1],8973892);for(let ot=0;ot<14;ot++){const Ut=Math.random()*120-60,Vt=Math.random()*120-60;if(Math.abs(Ut)<7||Math.abs(Vt)<7||Math.hypot(Ut,Vt)<12)continue;const pn=new Tt,tn=new $e(si(.28,.4,2.6,6),Li(5913118));tn.position.y=1.3,tn.castShadow=!0,pn.add(tn);const sn=new $e(Yt(1.6,8,8),Li(3774766,{emissive:1195540,emissiveIntensity:.3}));sn.position.y=3.3,sn.castShadow=!0,pn.add(sn),pn.position.set(Ut,0,Vt),x.add(pn),P.push({x:Ut,z:Vt,r:.7})}const xs=160,qi=new Ht,Gs=new Float32Array(xs*3);for(let ot=0;ot<xs;ot++)Gs[ot*3]=Math.random()*120-60,Gs[ot*3+1]=1+Math.random()*16,Gs[ot*3+2]=Math.random()*120-60;qi.setAttribute("position",new kn(Gs,3)),O=new nm(qi,new of({color:10092492,size:.22,transparent:!0,opacity:.6,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1})),x.add(O)}if(!a){const ne=[],oe=new Set(T);x.traverse(st=>{st instanceof $e&&!oe.has(st)&&ne.push(st)}),Kr(x,ne)}const F=a?ZM():null,R=F?uM():null;R&&p.add(R.root);const C=R?dy():null;C&&p.add(C.root);let N=f.bossProgress.regional;const k=R?tM():null;k&&p.add(k.root);let B=f.world.tower,G=f.world.portRings;const ie=R?_y():null;ie&&p.add(ie.root);const le=new z;let ye=!1;const J=(ne,oe)=>A.position.y<2&&Math.hypot(A.position.x-ne.x,A.position.z-ne.z)<oe,_e=F?iM():null;_e&&p.add(_e.root);const ve=(ne,oe)=>Math.max(R?.floor(ne,oe)??0,nM(ne,oe));let X=f.world.explored,te=f.world.portals,se=f.world.pin,Re=f.world.returned,ge=-1,re=!1,be=f.world.stage,Me=!1;F&&p.add(F.root);const W=i==="ostronauti",ue=i==="cabecaDura",ce=ry[i]();let Ee=0,me=!1,Be=0;const A=ce.root;Xv(A,Xf[i].color);const je=qv();p.add(je.mesh);let Oe=0;const Xe=f.world[m];A.position.set(Xe.x,Xe.y,Xe.z),Oe=Xe.y,!F&&P.some(ne=>Math.hypot(A.position.x-ne.x,A.position.z-ne.z)<ne.r+.72)&&A.position.set(0,0,14),A.rotation.y=Math.PI,p.add(A);const he=[11162931,6702250,11158562,4500070,8939178,13386786,4491468],lt=[],D=()=>{const ne=he[Math.floor(Math.random()*he.length)],oe=sb(ne);oe.scale.set(.92,.92,.92);let st,de;do st=Math.random()*110-55,de=Math.random()*110-55;while(Math.hypot(st-A.position.x,de-A.position.z)<16);oe.position.set(st,0,de),oe.rotation.y=Math.random()*6.28,p.add(oe),lt.push({g:oe,hp:65,maxHp:65,alive:!0,lastAtk:0,flash:0,wt:0,wa:0,animT:0,bodyMat:oe.userData.bodyMat,parts:oe.userData.parts,lunge:0,exp:24,zen:18,respawnAt:0})};if(!F)for(let ne=0;ne<8;ne++)D();let y=null;const H=[];let K=-1,fe=0,we=0;const Ce=new $e(new es(14.4,15.2,64),un(16763955,{transparent:!0,opacity:.55,side:an}));Ce.rotation.x=-Math.PI/2,Ce.position.y=.06,Ce.visible=!1,p.add(Ce);const Q=new $e(new es(2.6,3.2,32),un(16724770,{transparent:!0,opacity:0,side:an}));Q.rotation.x=-Math.PI/2,Q.position.y=.07,Q.visible=!1,p.add(Q);function pe(ne,oe){const st=$c[ne],de=st.build();de.position.set(oe.x,0,oe.z),p.add(de),Ce.position.set(oe.x,.06,oe.z),Ce.visible=!0;const He=F?Math.round(st.hp*.48)+ee.level*12:st.hp+ee.level*45;y={active:!0,idx:ne,location:oe,g:de,hp:He,maxHp:He,phase:1,flash:0,atkTimer:2.4,lastMelee:0,headY:de.userData.headY,accent:st.accent,accentHex:st.accentHex,ud:de.userData},Ue(oe.x,de.userData.headY+1.5,oe.z,st.name,st.accentHex,!0)}function Ve(){if(y){p.remove(y.g),y.g.traverse(ne=>{if(ne instanceof $e){ne.geometry.dispose();for(const oe of Array.isArray(ne.material)?ne.material:[ne.material])oe.dispose()}});for(const{mesh:ne}of H)p.remove(ne),ne.geometry.dispose(),ne.material.dispose();H.length=0,Ce.visible=!1,Q.visible=!1,K=-1,y=null,De=0}}function Je(ne){const oe=new $e(Yt(.42,8,8),un(ne.accent));oe.position.set(ne.g.position.x,ne.headY*.6,ne.g.position.z);const st=A.position.x-ne.g.position.x,de=A.position.z-ne.g.position.z,He=Math.atan2(st,de)+(Math.random()-.5)*.45,Ae=11;p.add(oe),H.push({mesh:oe,vx:Math.sin(He)*Ae,vz:Math.cos(He)*Ae,t:3})}function Fe(ne){if(!y||!y.active)return;const oe=Math.random()<.15;oe&&(ne=Math.round(ne*1.8)),y.hp-=ne,y.flash=1,Ue(y.g.position.x,y.headY,y.g.position.z,String(ne),oe?"#ffcc33":"#ffffff",oe),y.phase===1&&y.hp<=y.maxHp*.5&&(y.phase=2,Ue(y.g.position.x,y.headY+1,y.g.position.z,"FASE 2!",y.accentHex,!0)),y.hp<=0&&Ne()}function Ne(){if(!y)return;const{idx:ne,g:oe,headY:st}=y;Ue(oe.position.x,st,oe.position.z,"INSÍGNIA CONQUISTADA!","#ffcc33",!0),ee.exp+=400+ne*220,ee.zen+=300+ne*160,N=[...N,ne],ur=Math.max(ur,ne),ee.inventory=[...ee.inventory,Zc(ee.level+5,!0),Zc(ee.level+5,!0)],Fn("Insígnia conquistada! Os equipamentos foram para a mochila."),Ve()}const dt=[],yt=(ne,oe,st,de=!1)=>{if(!de&&Math.random()>.4)return;const He=Zc(st,de),Ae=He.rarityColor,ft=new $e(Yt(.3,10,10),un(Ae));ft.position.set(ne,.6,oe);const ht=new $e(new es(.34,.4,18),un(Ae,{transparent:!0,opacity:.5,side:an}));if(ht.rotation.x=-Math.PI/2,ht.position.y=-.5,ft.add(ht),p.add(ft),dt.push({id:Math.random().toString(36).slice(2),x:ne,z:oe,item:He,mesh:ft,bobT:Math.random()*6.28}),dt.length>14){const $t=dt.shift();p.remove($t.mesh)}},wt=new $e(new es(.8,1.1,28),un(6737151,{transparent:!0,opacity:.85,side:an}));wt.rotation.x=-Math.PI/2,wt.visible=!1,p.add(wt);let V=-1;const Pe=Jd(),ae=Jd();p.add(Pe.root,ae.root);const Ge=xt[i];let De=0,xe=!1,Ke=0,mt=0;const Kt=new Se,zt=f.level-1,oi=100+zt*18,Kn=60+zt*8,ee={hp:oi,maxHp:oi,mp:Kn,maxMp:Kn,level:f.level,exp:f.xp,zen:f.coins,atk:16+zt*5,def:5,kills:f.missions.kills,items:f.missions.items,completed:new Set(f.missions.completed),zoneId:F?"centro":Lh(A.position.x,A.position.z).id,missionIdx:f.missions.currentIdx,visitedZones:new Set(f.missions.visited),inventory:f.inventory,equipped:{...f.equipped},dead:0,bossIdx:Math.min(f.bossProgress.defeatedIdx+1,$c.length-1)};let ur=f.bossProgress.defeatedIdx,ji=0;function fs(ne=!1){const oe=o.current;let st=oe.world[m];const de=performance.now();(ne||de-ji>=1800)&&fn&&!y?.active&&!lt.some($t=>$t.alive&&$t.g.position.distanceToSquared(A.position)<36)&&(ji=de,Math.abs(A.position.x-st.x)+Math.abs(A.position.y-st.y)+Math.abs(A.position.z-st.z)>.12&&(st={x:A.position.x,y:A.position.y,z:A.position.z}));const Ae=oe.missions,ft=F?oe.currentZone:ee.zoneId;if(oe.world.portRings===G&&oe.world.tower===B&&oe.world.explored===X&&oe.world.portals===te&&oe.world.pin===se&&oe.world.returned===Re&&oe.world.scene===m&&oe.world.stage===be&&oe.world[m]===st&&Ae.kills===ee.kills&&Ae.items===ee.items&&Ae.currentIdx===ee.missionIdx&&Ae.visited.length===ee.visitedZones.size&&oe.currentZone===ft&&ee.level===oe.level&&ee.exp===oe.xp&&ee.zen===oe.coins&&ee.inventory===oe.inventory&&ee.equipped.arma===oe.equipped.arma&&ee.equipped.armadura===oe.equipped.armadura&&ur===oe.bossProgress.defeatedIdx&&N===oe.bossProgress.regional)return;const ht={level:ee.level,xp:ee.exp,coins:ee.zen,inventory:ee.inventory,equipped:{...ee.equipped},bossProgress:{defeatedIdx:ur,regional:N},currentZone:ft,missions:{...Ae,completed:[...ee.completed],currentIdx:ee.missionIdx,kills:ee.kills,items:ee.items,visited:[...ee.visitedZones]},world:{...oe.world,portRings:G,tower:B,explored:X,portals:te,pin:se,returned:Re,scene:m,stage:be,[m]:st}};o.current=ht,c(ht)}const Gn=[],Qn={s1:0,s2:0};let Fs=0,ps=0,Os=1,ks=0,Nn=0,zs=0,Bs=!1,Vs=0,ms=.3,_n=0,fn=!0,Ha=0;const gs={elapsedTime:0},Ai=new z,I=new z,j=new z,$=A.position.clone(),Z=new z,Y=new z,ke=(ne,oe,st)=>{let de=(oe-ne+Math.PI)%(Math.PI*2)-Math.PI;return de<-Math.PI&&(de+=Math.PI*2),ne+de*st},Ue=(ne,oe,st,de,He,Ae)=>{Gn.push({wx:ne,wy:oe,wz:st,born:gs.elapsedTime,text:de,color:He,crit:Ae}),Gn.length>28&&Gn.shift()},ze=()=>({x:Math.sin(A.rotation.y),z:Math.cos(A.rotation.y)}),Qe=()=>Yc[ee.missionIdx%Yc.length],nt=()=>{const ne=Qe();let oe=!1;ne.type==="kill"&&ee.kills>=ne.target&&(oe=!0),ne.type==="item"&&ee.items>=ne.target&&(oe=!0),ne.type==="zone"&&ee.visitedZones.has(ne.target)&&(oe=!0),ne.type==="zen"&&ee.zen>=ne.target&&(oe=!0),oe&&(ee.exp+=ne.rew.exp,ee.zen+=ne.rew.zen,Ue(A.position.x,3.5,A.position.z,"MISSÃO! +"+ne.rew.zen+" Zen","#ffcc33",!0),ee.completed.add("arena-"+ee.missionIdx%Yc.length),ee.missionIdx++,ee.kills=0,ee.items=0)};function gt(ne,oe){const st=Math.random()<.15;st&&(oe=Math.round(oe*1.8)),ne.hp-=oe,ne.flash=1,Ue(ne.g.position.x,2.9,ne.g.position.z,String(oe),st?"#ffcc33":"#ffffff",st),ne.hp<=0&&(ne.alive=!1,ne.g.visible=!1,ne.respawnAt=gs.elapsedTime+3+Math.random()*2,ee.exp+=ne.exp,ee.zen+=ne.zen,ee.kills++,Ue(ne.g.position.x,3.1,ne.g.position.z,"+"+ne.exp+" XP","#33ff99",!1),yt(ne.g.position.x,ne.g.position.z,ee.level),nt())}function Et(){Os*=-1,Fs=.22;const ne=ze();for(const oe of lt){if(!oe.alive)continue;const st=oe.g.position.x-A.position.x,de=oe.g.position.z-A.position.z,He=Math.hypot(st,de);if(He<3.1&&(st/He*ne.x+de/He*ne.z>.15||He<1.6)){const ft=ee.atk+(ee.equipped.arma?.atk||0);gt(oe,Math.round(ft*(.88+Math.random()*.3)))}}if(y&&y.active){const oe=y.g.position.x-A.position.x,st=y.g.position.z-A.position.z;if(Math.hypot(oe,st)<5){const He=ee.atk+(ee.equipped.arma?.atk||0);Fe(Math.round(He*(.88+Math.random()*.3)))}}}function at(){Qn.s1>0||ee.mp<bo.energy||(ee.mp-=bo.energy,Qn.s1=bo.cooldown,ps=bo.duration,Ke=.45)}function Ft(ne){const oe=$v(ne,ps);ee.hp-=oe,Ue(A.position.x,A.position.y+2.5,A.position.z,oe?String(oe):"Defendeu!",oe?"#ff6655":"#59ecff",!1)}function Qt(ne){if(ne==="s1"&&ue){at();return}const oe=ne==="s1"?Ge.first:Ge.second,st=ne==="s1"?12:24;if(Qn[ne]>0||ee.mp<st)return;Qn[ne]=ne==="s1"?1.8:4.2,ee.mp-=st,Ke=.48;const de=A.position,He=A.rotation.y,Ae=ze(),ft=nn=>bp(oe,nn.x-de.x,nn.z-de.z,Ae.x,Ae.z),ht=Math.round(tb(ee.atk,ee.equipped.arma)*oe.strength);W&&ne==="s1"&&(mt=.2,Kt.set(Ae.x,Ae.z));let $t=oe.reach;y?.active&&ft(y.g.position)&&(oe.shape==="orb"&&($t=Math.hypot(y.g.position.x-de.x,y.g.position.z-de.z)),oe.slow&&(De=gs.elapsedTime+oe.slow),Fe(ht));for(const nn of lt)nn.alive&&ft(nn.g.position)&&(oe.slow&&(nn.slowUntil=gs.elapsedTime+oe.slow),gt(nn,ht));Pe.start(oe,de,He,$t)}const Te=n.current.getContext("2d"),Bt=Math.min(window.devicePixelRatio,2),Sn=()=>{const ne=n.current;ne.width=s.current.w*Bt,ne.height=s.current.h*Bt,ne.style.width=s.current.w+"px",ne.style.height=s.current.h+"px",Te.setTransform(Bt,0,0,Bt,0,0)};Sn();function Ye(ne){const oe=s.current.w,st=s.current.h;Te.clearRect(0,0,oe,st);for(const de of lt){if(!de.alive||(Ai.set(de.g.position.x,3.4,de.g.position.z).project(M),Ai.z>1)||Math.hypot(de.g.position.x-A.position.x,de.g.position.z-A.position.z)>44)continue;const Ae=(Ai.x*.5+.5)*oe,ft=(-Ai.y*.5+.5)*st,ht=44,$t=Math.max(0,de.hp/de.maxHp);Te.fillStyle="rgba(0,0,0,0.55)",Te.fillRect(Ae-ht/2-1,ft-4,ht+2,7),Te.fillStyle="#ff4444",Te.fillRect(Ae-ht/2,ft-3,ht*$t,5)}Te.textAlign="center",Te.textBaseline="middle";for(const de of Gn){const He=ne-de.born;if(He>.95||(Ai.set(de.wx,de.wy,de.wz).project(M),Ai.z>1))continue;const Ae=(Ai.x*.5+.5)*oe,ft=(-Ai.y*.5+.5)*st-He*48,ht=1-He/.95;Te.globalAlpha=ht,Te.font=(de.crit?"900 24px":"900 16px")+" 'Segoe UI',sans-serif",Te.fillStyle="rgba(0,0,0,0.8)",Te.fillText((de.crit?"+":"")+de.text,Ae+1,ft+1),Te.fillStyle=de.color,Te.fillText((de.crit?"+":"")+de.text,Ae,ft)}if(Te.globalAlpha=1,!F&&!(y&&y.active)&&st>=320){const He=oe-72-8,Ae=48,ft=$t=>He+($t/160+.5)*72,ht=$t=>Ae+($t/160+.5)*72;Te.fillStyle="rgba(8,16,12,0.82)",Te.fillRect(He,Ae,72,72),Te.fillStyle="rgba(26,26,58,0.5)",Te.fillRect(He,Ae,72/2,72/2),Te.fillStyle="rgba(10,30,46,0.5)",Te.fillRect(He+72/2,Ae,72/2,72/2),Te.fillStyle="rgba(48,18,10,0.5)",Te.fillRect(He+72/2,Ae+72/2,72/2,72/2),Te.fillStyle="rgba(16,46,12,0.5)",Te.fillRect(He,Ae+72/2,72/2,72/2),Te.fillStyle="#333",Te.fillRect(He,Ae+72/2-2,72,4),Te.fillRect(He+72/2-2,Ae,4,72);for(const $t of dt)Te.fillStyle="#"+$t.item.rarityColor.toString(16).padStart(6,"0"),Te.beginPath(),Te.arc(ft($t.x),ht($t.z),2,0,6.28),Te.fill();Te.fillStyle="#ff4444";for(const $t of lt)$t.alive&&(Te.beginPath(),Te.arc(ft($t.g.position.x),ht($t.g.position.z),2.2,0,6.28),Te.fill());Te.fillStyle="#fff",Te.beginPath(),Te.arc(ft(A.position.x),ht(A.position.z),3.5,0,6.28),Te.fill(),Te.strokeStyle="#22ff88",Te.lineWidth=1.5,Te.stroke(),Te.strokeStyle="rgba(34,255,136,0.5)",Te.lineWidth=1,Te.strokeRect(He,Ae,72,72)}if(y&&y.active){const de=$c[y.idx],He=Math.min(oe-30,440),Ae=(oe-He)/2,ft=126,ht=16,$t=Math.max(0,y.hp/y.maxHp);Te.textAlign="center",Te.textBaseline="middle",Te.font="900 13px 'Segoe UI',sans-serif",Te.fillStyle="rgba(0,0,0,0.75)",Te.fillText(de.name+" · "+de.sub,oe/2+1,ft-11+1),Te.fillStyle=de.accentHex,Te.fillText(de.name+" · "+de.sub,oe/2,ft-11),Te.fillStyle="rgba(0,0,0,0.7)",Te.fillRect(Ae-2,ft-2,He+4,ht+4),Te.fillStyle="#220000",Te.fillRect(Ae,ft,He,ht);const nn=Te.createLinearGradient(Ae,0,Ae+He,0);nn.addColorStop(0,"#ff2200"),nn.addColorStop(1,de.accentHex),Te.fillStyle=nn,Te.fillRect(Ae,ft,He*$t,ht),Te.strokeStyle="#ffffff",Te.lineWidth=1.5,Te.beginPath(),Te.moveTo(Ae+He*.5,ft),Te.lineTo(Ae+He*.5,ft+ht),Te.stroke(),Te.strokeStyle=de.accentHex,Te.lineWidth=1,Te.strokeRect(Ae-2,ft-2,He+4,ht+4),Te.fillStyle="#fff",Te.font="700 10px 'Segoe UI',sans-serif",Te.textAlign="right",Te.fillText("FASE "+y.phase+" · "+Math.max(0,Math.ceil(y.hp))+"/"+y.maxHp,Ae+He,ft+ht+9)}}let Cn;const Pt=GM(v,L,O),Yn=new URLSearchParams(location.search).get("debug")==="1";let Hn=0,$n=0,Xi=0,Wt="";const en=ne=>{if(Cn=requestAnimationFrame(en),document.hidden)return;const oe=r.current;if(Pt.configure(oe),oe==="battery"){if(ne<$n-1)return;$n=Math.max(ne,$n)+1e3/30}else $n=0;const st=Hn?ne-Hn:0;Hn=ne,Pt.sample(st);const de=Math.min(st/1e3,.05);gs.elapsedTime+=de,Ha++;const He=gs.elapsedTime,Ae=e.current,ft=Ae.keys,ht=!!R&&be==="lit";if(ht&&Ae.pinRequest!==null&&(se=Ae.pinRequest,Ae.pinRequest=null),ht&&fn&&Ae.towerAction){const q=Ae.towerAction;if(J(rn[q],2.55)){const Ie=eM(B,q);B=Ie.progress,ee.zen+=Ie.coins,Ie.coins&&(Ue(A.position.x,A.position.y+2.8,A.position.z,"+"+Ie.coins+" moedas","#ffdb72",!0),se=bn.region,Fn("Você ganhou "+Ie.coins+" moedas! O Porto Espacial está marcado no mapa.")),fs(!0)}}if(Ae.towerAction=null,Ae.mapOpen||Ae.readingTower||Ae.readingJournal){fs();return}if(Ae.travel){Ae.travel=!1;const q=th(A.position.x,A.position.z),Ie=q===4||se!==q&&te.includes(se)?se:4;if(ht&&fn&&q>=0&&Ie!==q&&te.includes(q)&&te.includes(Ie)){const St=Su(Ie);R.update(St.x,St.z),A.position.set(St.x,R.floor(St.x,St.z),St.z),$.copy(A.position),_n=0,Ee=0,re=!1,xe=!1,mt=0,ji=-1/0}}if(Ae.equipItem){const q=ee.inventory.find(Ie=>Ie.uid===Ae.equipItem);if(q){const Ie=ee.equipped[q.slot];ee.equipped[q.slot]=q,ee.inventory=ee.inventory.filter(St=>St.uid!==q.uid),Ie&&(ee.inventory=[...ee.inventory,Ie]),Ue(A.position.x,3,A.position.z,"Equipado!","#33ff99",!1)}Ae.equipItem=null}if(Ae.sellItem){const q=ee.inventory.find(Ie=>Ie.uid===Ae.sellItem);if(q){const Ie=Math.floor((q.atk+q.def)*6*(1+(q.plus||0)));ee.zen+=Ie,ee.inventory=ee.inventory.filter(St=>St.uid!==q.uid),Ue(A.position.x,2.8,A.position.z,"+"+Ie+" Zen","#ffcc33",!1)}Ae.sellItem=null}if(ht){const{x:q,z:Ie}=A.position;y&&Math.hypot(q-y.location.x,Ie-y.location.z)>nh&&Ve();const St=uy(q,Ie,N);!y&&St>=0&&pe(St,er[St]),C?.update(q,Ie,!0,He)}else C?.update(0,0,!1);const $t=Ae.punches;if(Ae.punches=0,!F||ht)for(let q=0;q<$t;q++)Et();if((!F||ht)&&(Ae.skill1||ft.k)&&Qt("s1"),Ae.skill1=!1,(!F||ht)&&(Ae.skill2||ft.l)&&Qt("s2"),Ae.skill2=!1,Ke=Math.max(0,Ke-de),Pe.update(de),ae.update(de),ps=Math.max(0,ps-de),Fs=Math.max(0,Fs-de),Qn.s1=Math.max(0,Qn.s1-de),Qn.s2=Math.max(0,Qn.s2-de),ee.mp=Math.min(ee.maxMp,ee.mp+ee.maxMp*.07*de),ee.hp=Math.min(ee.maxHp,ee.hp+ee.maxHp*.012*de),F){const q=Math.hypot(A.position.x-F.npc.x,A.position.z-F.npc.z)<2.7;Ae.interact&&q&&fn&&(be==="arrival"||be==="return")&&(Me=!0),Ae.continueDialogue&&Me&&(be=be==="arrival"?"cell":"lit",Me=!1),Ae.interact=!1,Ae.continueDialogue=!1}let nn=Ae.mx,xs=Ae.my;ft.w&&(xs=-1),ft.s&&(xs=1),ft.a&&(nn=-1),ft.d&&(nn=1);const qi=a&&be==="lit"&&!Ae.dismissedCelebration;(Me||qi||Ae.mapOpen)&&(nn=xs=0,Ae.jump=!1);const Gs=Math.hypot(nn,xs)>.1,ot=((ft.arrowleft?1:0)-(ft.arrowright?1:0))*1.6*de-Ae.lookDX*.005;Ae.looking||ot?(ks+=ot,zs=.85,Bs=!1):zs=Math.max(0,zs-de),Gs?(Bs&&(ks=Nn),Bs=!0):Bs&&zs===0&&!Me&&!qi&&(ks=Nn+wn.euclideanModulo(A.rotation.y+2*Math.PI-Nn,2*Math.PI)-Math.PI),Nn=ke(Nn,ks,1-Math.exp(-de*9)),ms+=((ft.arrowup?1:0)-(ft.arrowdown?1:0))*1.1*de-Ae.lookDY*.005,Ae.lookDX=Ae.lookDY=0,ms=Math.max(.06,Math.min(.92,ms));const Ut=-xs,Vt=nn,pn={x:-Math.sin(Nn),z:-Math.cos(Nn)},tn={x:Math.cos(Nn),z:-Math.sin(Nn)};let sn=pn.x*Ut+tn.x*Vt,cn=pn.z*Ut+tn.z*Vt;const mn=Math.hypot(sn,cn),ln=Gs,ei=Ae.sprint||ft.shift||(W||i==="espinhoso"&&!y)&&Math.hypot(Ae.mx,Ae.my)>.84,Hs=re?14:(ei?Ge.run:6.4)*wn.clamp(mn,0,1);ln&&(sn/=mn,cn/=mn,A.rotation.y=ke(A.rotation.y,Math.atan2(sn,cn),1-Math.exp(-de*19)));const Nu=mt>0&&!Me&&!qi;mt=Math.max(0,mt-de);const Du=Nu?Kt.x*16*de:ln?sn*Hs*de:0,Uu=Nu?Kt.y*16*de:ln?cn*Hs*de:0;Ae.jump&&(Ae.jump=!1,fn?(_n=8.4,xe=!1,fn=!1):W&&!me?(me=!0,Ee=.55,_n=Math.max(_n,5.2)):W&&ht?(re=!re,Ae.cancelGlide=!re,Ee=0):!W&&!xe&&(xe=!0,_n=Math.max(_n,Ge.air),ae.start(Ge.first,A.position,A.rotation.y,1.2)));const Fu=Ee>0;Ee=Math.max(0,Ee-de),Be=Math.max(0,Be-de*4.5),_n=Fu?Math.min(8,_n+11*de):_n-22*de,ht&&me&&Ee===0&&_n<0&&!Ae.cancelGlide&&(re=!0),re&&(_n=Math.max(_n,-1.9));const Jf=fn;if(F){R.update(A.position.x,A.position.z),le.copy(A.position);const q=Math.max(1,Math.ceil(de*60));let Ie="air";for(let St=0;St<q;St++)Ie=jM(A.position,Du/q,_n*de/q,Uu/q,F.solids,ht?ve:void 0,ht?R.solids:void 0);if(ht){const St=String(Ks(A.position.x,A.position.z));X.includes(St)||(X=[...X,St]),ge=th(A.position.x,A.position.z),(Ie!=="floor"||Math.abs(A.position.y-R.floor(A.position.x,A.position.z))>2)&&(ge=-1),ge>=0&&!te.includes(ge)&&(te=[...te,ge],Ue(A.position.x,A.position.y+3.2,A.position.z,"Portal aceso!","#ffdb72",!0),ge===1&&(se=4,Fn("Você encontrou a Torre do Tempo! Toque no portal para voltar à cidade.")),ji=-1/0),ge===4&&te.includes(1)&&!Re&&(Re=!0,ji=-1/0)}fn=Ie==="floor",Ie!=="air"&&(_n=0)}else A.position.x+=Du,A.position.z+=Uu,A.position.y+=_n*de,fn=A.position.y<=0,fn&&(A.position.y=0,_n=0);if(fn&&(Jf||(Be=1),Oe=A.position.y,xe=!1,me=!1,re=!1,Ae.cancelGlide=!1,Ee=0),F){if(be==="cell"&&Math.hypot(A.position.x-F.cell.position.x,A.position.z-F.cell.position.z)<1.3&&Math.abs(A.position.y+.95-F.cell.position.y)<.85&&(be="return"),ht&&B.stage==="collect"){const St=rn.gears.findIndex((Rt,Jt)=>!B.gears.includes(Jt)&&J(Rt,1.4));St>=0&&(B=Q2(B,St),Ue(A.position.x,2.5,A.position.z,B.gears.length+"/"+rn.gears.length,"#ffdb72",!0),B.stage==="turnIn"&&Fn("Três engrenagens! Volte para o Tico."))}const q=ht&&Ks(A.position.x,A.position.z)===bn.region&&B.stage==="done";q&&!ye&&G===0&&Fn(bn.instructions),ye=q;const Ie=bn.rings[G];q&&me&&Ie&&xy(le,A.position,Ie)&&(G++,Ue(Ie.x,Ie.y+1.2,Ie.z,G+"/"+bn.rings.length,"#44f7c5",!0),G===bn.rings.length?(ee.zen+=bn.reward,Fn("Pista acesa! Você ganhou "+bn.reward+" moedas.")):Fn("Anel aceso! Pouse para recarregar o jato.")),ie?.update(G,He,q),k?.update(B,He,ht&&Ks(A.position.x,A.position.z)===1),_e?.update(He),R?.animate(He),F.update(He,be)}else{A.position.x=Math.max(-70,Math.min(70,A.position.x)),A.position.z=Math.max(-70,Math.min(70,A.position.z));for(const q of P){const Ie=A.position.x-q.x,St=A.position.z-q.z,Rt=Math.hypot(Ie,St),Jt=q.r+.72;Rt<Jt&&Rt>.001&&(A.position.x+=Ie/Rt*(Jt-Rt),A.position.z+=St/Rt*(Jt-Rt))}}const Ci=Lh(A.position.x,A.position.z);!F&&Ci.id!==ee.zoneId&&(ee.zoneId=Ci.id,ee.visitedZones.add(Ci.id),Ue(A.position.x,3.4,A.position.z,Ci.name,Ci.color,!1),p.fog.color.setHex(Ci.fog),b.color.setHex(Ci.amb),nt());const Ou=i==="espinhoso"&&ht&&ln&&ei&&fn&&!y;ce.animate({dt:de,time:He,speed:ln?Hs/10:0,grounded:fn,landing:Be,punch:Os*Fs/.22,special:Ke/.48,shieldSeconds:ps,thrust:Fu,rising:_n>0,gliding:re,driving:Ou});const ku=ht?ve(A.position.x,A.position.z):0,Kf=fn||Math.abs(Oe-ku)<.15?Oe:ku;je.update(A.position,Kf,A.rotation.y,Ou);for(const q of lt){if(!q.alive){if(He>=q.respawnAt){q.hp=q.maxHp,q.alive=!0,q.g.visible=!0;let Rn,_i;do Rn=Math.random()*110-55,_i=Math.random()*110-55;while(Math.hypot(Rn-A.position.x,_i-A.position.z)<18);q.g.position.set(Rn,0,_i)}continue}q.flash>0&&(q.flash=Math.max(0,q.flash-de*4),q.bodyMat.emissiveIntensity=q.flash*.9);const Ie=A.position.x-q.g.position.x,St=A.position.z-q.g.position.z,Rt=Math.hypot(Ie,St);let Jt=!1;if(Rt<22){if(Rt>2.4){const Rn=3.6*de*(He<q.slowUntil?.24:1);q.g.position.x+=Ie/Rt*Rn,q.g.position.z+=St/Rt*Rn,q.g.rotation.y=ke(q.g.rotation.y,Math.atan2(Ie,St),.2),Jt=!0}else if(He-q.lastAtk>1.3){q.lastAtk=He,q.lunge=1;const Rn=ee.def+(ee.equipped.armadura?.def||0),_i=Math.max(1,Math.round(5-Rn*.4+q.maxHp*.06));Ft(_i)}}else q.wt-=de,q.wt<=0&&(q.wa=Math.random()*6.28,q.wt=1+Math.random()*2),q.g.position.x+=Math.cos(q.wa)*1.4*de,q.g.position.z+=Math.sin(q.wa)*1.4*de,Jt=!0;q.g.position.x=Math.max(-70,Math.min(70,q.g.position.x)),q.g.position.z=Math.max(-70,Math.min(70,q.g.position.z)),q.animT+=de*(Jt?1:0);const Wn=Math.sin(q.animT*10)*.5;q.parts&&(q.parts.legL.rotation.x=Wn,q.parts.legR.rotation.x=-Wn,q.lunge=Math.max(0,q.lunge-de*3),q.parts.armR.rotation.x=-q.lunge*1.6)}if(y&&y.active){const q=y,Ie=q.ud||{},St=He<De?de*.24:de;q.flash>0&&(q.flash=Math.max(0,q.flash-de*4));const Rt=A.position.x-q.g.position.x,Jt=A.position.z-q.g.position.z,Wn=Math.hypot(Rt,Jt)||1;q.g.rotation.y=ke(q.g.rotation.y,Math.atan2(Rt,Jt),.05);const Rn=q.phase===2?3.4:2.3;Wn>4.5&&(q.g.position.x+=Rt/Wn*Rn*St,q.g.position.z+=Jt/Wn*Rn*St);const _i=q.g.position.x-q.location.x,nc=q.g.position.z-q.location.z,Qr=Math.hypot(_i,nc);if(Qr>13&&(q.g.position.x=q.location.x+_i*13/Qr,q.g.position.z=q.location.z+nc*13/Qr),Ie.wingsL&&(Ie.wingsL.rotation.z=.5+Math.sin(He*4)*.45,Ie.wingsR.rotation.z=-.5-Math.sin(He*4)*.45),Ie.hover&&(q.g.position.y=.4+Math.sin(He*1.5)*.4),Ie.clockHands&&(Ie.clockHands[0].rotation.z-=de*1.4,Ie.clockHands[1].rotation.z-=de*.5),Ie.crown&&(Ie.crown.rotation.y+=de*1),Ie.core&&Ie.core.scale.setScalar(1+Math.sin(He*6)*.14),Wn<4.5&&He-q.lastMelee>(He<De?3.5:1.4)){q.lastMelee=He;const Zi=ee.def+(ee.equipped.armadura?.def||0),Wa=Math.max(3,Math.round(14+q.idx*4-Zi*.4));Ft(Wa)}if(q.atkTimer-=St,q.atkTimer<=0)if(q.atkTimer=q.phase===2?1.7:2.7,Math.random()<.5)fe=A.position.x,we=A.position.z,K=He,Q.position.set(fe,.07,we),Q.visible=!0;else{const Zi=q.phase===2?3:1;for(let Wa=0;Wa<Zi;Wa++)Je(q)}}if(K>=0){const q=(He-K)/.8;if(Q.material.opacity=.75*(.4+.6*Math.sin(q*Math.PI*4)*(q<.9?1:0)),q>=1){if(Q.visible=!1,K=-1,Math.hypot(A.position.x-fe,A.position.z-we)<3.4){const St=ee.def+(ee.equipped.armadura?.def||0),Rt=y?y.idx:0,Jt=Math.max(6,Math.round(28+Rt*6-St*.5));Ft(Jt)}wt.position.set(fe,.1,we),wt.visible=!0,V=He}}for(let q=H.length-1;q>=0;q--){const Ie=H[q];if(Ie.mesh.position.x+=Ie.vx*de,Ie.mesh.position.z+=Ie.vz*de,Ie.t-=de,Math.hypot(A.position.x-Ie.mesh.position.x,A.position.z-Ie.mesh.position.z)<1.5){const Rt=ee.def+(ee.equipped.armadura?.def||0),Jt=y?y.idx:0,Wn=Math.max(3,Math.round(15+Jt*4-Rt*.4));Ft(Wn),p.remove(Ie.mesh),H.splice(q,1)}else Ie.t<=0&&(p.remove(Ie.mesh),H.splice(q,1))}for(let q=dt.length-1;q>=0;q--){const Ie=dt[q];if(Ie.bobT+=de*2,Ie.mesh.position.y=.55+Math.sin(Ie.bobT)*.15,Ie.mesh.rotation.y+=de*1.4,Math.hypot(A.position.x-Ie.x,A.position.z-Ie.z)<1.8&&ee.inventory.length<24){p.remove(Ie.mesh),dt.splice(q,1);const Rt=Ie.item,Jt=ee.equipped[Rt.slot],Wn=Rt.slot==="arma";!Jt||(Wn?Rt.atk>Jt.atk:Rt.def>Jt.def)?(Jt&&(ee.inventory=[...ee.inventory,Jt]),ee.equipped[Rt.slot]=Rt):ee.inventory=[...ee.inventory,Rt],ee.items++;const Rn=Wn?`+${Zo(Rt)} Especial`:`+${Rt.def} Defesa`;Ue(Ie.x,1.8,Ie.z,Rt.name,Rt.rarityHex,!1),Ue(Ie.x,2.55,Ie.z,Rn,Rt.rarityHex,!0),nt()}}if(V>=0){const q=(He-V)/.42;q>=1?(wt.visible=!1,V=-1):(wt.scale.setScalar(1+q*5.8),wt.material.opacity=.85*(1-q))}if(ee.hp<=0&&ee.dead===0&&(ee.dead=1),ee.dead===1){ee.dead=0,ee.hp=Math.floor(ee.maxHp*.6),ee.mp=Math.floor(ee.maxMp*.5);const q=o.current.world[m];if(y?.active){const{x:Ie,z:St}=y.location;Ve(),A.position.set(Ie,0,St+nh+3),$.copy(A.position),ji=-1/0}else A.position.set(q.x,q.y,q.z);_n=0,Ue(A.position.x,3,A.position.z,"RENASCEU","#ff5555",!0)}for(const q of S)q.offset.y=(q.offset.y-de*.9)%1;O&&(O.rotation.y+=de*.015,O.position.y=Math.sin(He*.3)*.4);for(const q of T)q.rotation.y+=de*.03;g.position.copy(M.position),$.lerp(A.position,1-Math.exp(-de*11));const tc=8.5;if(I.set($.x+Math.sin(Nn)*Math.cos(ms)*tc,$.y+2+Math.sin(ms)*tc,$.z+Math.cos(Nn)*Math.cos(ms)*tc),j.copy($),j.y+=2.1,Vs=wn.lerp(Vs,Me||qi?1:0,1-Math.exp(-de*6)),F&&Vs>.001&&(qi?(Z.set(6.8,5,3.8),Y.set(0,3.7,-8.7)):Me&&(Z.set(F.npc.x+2.7,2.6,F.npc.z+4.3),Y.set(F.npc.x,1.4,F.npc.z)),I.lerp(Z,Vs),j.lerp(Y,Vs)),R&&F&&!Me&&!qi){const q=I.x-j.x,Ie=I.y-j.y,St=I.z-j.z;for(let Rt=1;Rt<=16;Rt++){const Jt=Rt/16,Wn=j.x+q*Jt,Rn=j.y+Ie*Jt,_i=j.z+St*Jt;if(R.floor(Wn,_i)+.22>Rn||[F.solids,R.solids].some(Qr=>Qr.some(Zi=>Rn>Zi.bottom-.15&&Rn<Zi.top+.15&&(Wn-Zi.x)**2+(_i-Zi.z)**2<(Zi.radius+.22)**2))){I.lerpVectors(j,I,Math.max(.06,(Rt-1)/16));break}}}for(M.position.copy(I),M.lookAt(j),L.target.position.copy(A.position),L.position.set(A.position.x+30,46,A.position.z+22);ee.exp>=Io(ee.level);)ee.exp-=Io(ee.level),ee.level++,ee.maxHp+=18,ee.maxMp+=8,ee.atk+=5,ee.hp=ee.maxHp,ee.mp=ee.maxMp,Ue(A.position.x,3.2,A.position.z,"Nível "+ee.level,"#ffcc33",!0);if(fs(),v.render(p,M),Yn&&ne>=Xi&&(Wt=Pt.report(ht?Fi[Ks(A.position.x,A.position.z)]:F?"Praça do Farol":Ci.name),Xi=ne+700),Ye(He),Ha%6===0){const q=Qe();let Ie=0;q.type==="kill"?Ie=Math.min(ee.kills,q.target):q.type==="item"?Ie=Math.min(ee.items,q.target):q.type==="zone"?Ie=ee.visitedZones.has(q.target)?1:0:q.type==="zen"&&(Ie=Math.min(ee.zen,q.target)),t.current={debugReport:Wt,hp:ee.hp,maxHp:ee.maxHp,mp:ee.mp,maxMp:ee.maxMp,level:ee.level,exp:ee.exp,expNeed:Io(ee.level),zen:o.current.coins,zoneName:Ci.name,zoneColor:Ci.color,mission:{text:q.text,progress:Ie,target:q.type==="zone"?1:q.target},cds:{...Qn},ready:{s1:ee.mp>=12,s2:ee.mp>=24},inventory:[...ee.inventory],equipped:{...ee.equipped},bossActive:!!(y&&y.active),bossIdx:ee.bossIdx}}for(F&&t.current&&(t.current.plaza={stage:be,x:A.position.x,z:A.position.z,regionalGuide:ht&&fn?wu.findIndex(q=>J(q,2.5)):-1,nearPortal:ge,nearGuide:ht&&fn&&J(rn.guide,2.55),nearChest:ht&&fn&&J(rn.chest,2.55),gliding:re,airborne:!fn,fuel:me?Ee/.55:1,talking:Me,canTalk:fn&&Math.hypot(A.position.x-F.npc.x,A.position.z-F.npc.z)<2.7});Gn.length&&He-Gn[0].born>.95;)Gn.shift()};Cn=requestAnimationFrame(en);const ci=()=>{fs(!0),Object.assign(e.current,{keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:!1,punches:0,jump:!1,skill1:!1,skill2:!1,interact:!1,continueDialogue:!1}),Hn=0,$n=0,Pt.reset(),Lr()&&window.speechSynthesis.cancel()},Xt=()=>{document.hidden&&ci()};document.addEventListener("visibilitychange",Xt),window.addEventListener("pagehide",ci);const xi=()=>{const ne=u.clientWidth,oe=u.clientHeight;s.current={w:ne,h:oe},M.aspect=ne/oe,M.updateProjectionMatrix(),v.setSize(ne,oe),Sn()};return window.addEventListener("resize",xi),()=>{cancelAnimationFrame(Cn),fs(!0),document.removeEventListener("visibilitychange",Xt),window.removeEventListener("pagehide",ci),window.removeEventListener("resize",xi),R&&(p.remove(R.root),R.dispose()),v.dispose(),p.traverse(ne=>{if(ne instanceof is&&ne.dispose(),ne.geometry&&ne.geometry?.dispose?.(),ne.material){const oe=ne.material;(Array.isArray(oe)?oe:[oe]).forEach(st=>{st.map?.dispose?.(),st.dispose?.()})}}),v.domElement.parentNode&&v.domElement.parentNode.removeChild(v.domElement)}},[i,e,t,n,s,r,a,o,c]),E.jsx("div",{ref:l,style:{position:"absolute",inset:0}})}function gb({inputRef:i,hud:e,clsId:t,plazaMode:n,exploring:s}){const r=et.useRef(null),[a,o]=et.useState({x:0,y:0}),c=et.useRef(null),l=U=>{c.current===null&&(U.currentTarget.setPointerCapture(U.pointerId),c.current=U.pointerId,u(U))},u=U=>{if(c.current!==U.pointerId)return;const x=r.current.getBoundingClientRect(),P=x.left+x.width/2,S=x.top+x.height/2;let T=U.clientX-P,O=U.clientY-S;const F=x.width/2,R=Math.hypot(T,O);R>F&&(T=T/R*F,O=O/R*F),o({x:T,y:O}),i.current.mx=T/F,i.current.my=O/F},d=U=>{c.current===U.pointerId&&(c.current=null,o({x:0,y:0}),i.current.mx=0,i.current.my=0)},h=et.useRef(null),f=et.useRef({x:0,y:0}),m=U=>{h.current===null&&(i.current.looking=!0,U.currentTarget.setPointerCapture(U.pointerId),h.current=U.pointerId,f.current={x:U.clientX,y:U.clientY})},v=U=>{h.current===U.pointerId&&(i.current.lookDX+=U.clientX-f.current.x,i.current.lookDY+=U.clientY-f.current.y,f.current={x:U.clientX,y:U.clientY})},p=U=>{h.current===U.pointerId&&(h.current=null,i.current.looking=!1)},[g,_]=et.useState(!1);et.useEffect(()=>()=>{i.current.sprint=!1,i.current.mx=i.current.my=0,i.current.looking=!1},[i]);const M=xt[t],b=e?.cds||{},L=s||!n,w=(U,x,P,S,T)=>E.jsxs("button",{"aria-label":T,onPointerDown:O=>{O.stopPropagation(),P()},onClick:O=>{O.detail===0&&P()},style:{position:"absolute",borderRadius:"50%",color:"#fff",fontWeight:900,touchAction:"none",zIndex:3,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",...x},children:[E.jsx(it,{name:U,size:Number(x.fontSize)||22}),S>.05&&E.jsx("div",{style:{position:"absolute",inset:0,background:"#000a",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900},children:S.toFixed(1)})]});return E.jsxs(E.Fragment,{children:[E.jsx("div",{onPointerDown:m,onPointerMove:v,onPointerUp:p,onPointerCancel:p,onLostPointerCapture:p,style:{position:"absolute",inset:0,touchAction:"none",zIndex:1}}),E.jsx("div",{ref:r,onPointerDown:l,onPointerMove:u,onPointerUp:d,onPointerCancel:d,onLostPointerCapture:d,style:{position:"absolute",left:18,bottom:22,width:132,height:132,borderRadius:"50%",background:"radial-gradient(circle,#ffffff28,#00000060)",border:"2px solid #ffffff50",touchAction:"none",zIndex:3},children:E.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:"50%",background:"radial-gradient(circle,#ffcc33,#aa7700)",border:"2px solid #fff8",transform:`translate(${a.x}px,${a.y}px)`,boxShadow:"0 2px 8px #000a"}})}),L&&E.jsxs("button",{className:"game-run-button","aria-pressed":g,onClick:()=>{const U=!g;_(U),i.current.sprint=U},children:[E.jsx(it,{name:"wind",size:19})," Correr"]}),L&&w("fist",{right:16,bottom:16,width:92,height:92,fontSize:28,background:"radial-gradient(circle,#ff555588,#7a0000)",border:"3px solid #ff8888"},()=>i.current.punches++,0,"Soco"),L&&w(M.first.icon,{right:120,bottom:99,width:72,height:72,fontSize:24,background:e?.ready?.s1&&(b.s1||0)<=.05?"radial-gradient(circle,#ffaa3366,#7a4400)":"#1a1a22",border:"2px solid #ffaa55",opacity:e?.ready?.s1?1:.5},()=>i.current.skill1=!0,b.s1||0,M.first.name),L&&w(M.second.icon,{right:25,bottom:118,width:72,height:72,fontSize:24,background:e?.ready?.s2&&(b.s2||0)<=.05?"radial-gradient(circle,#bb55ff66,#3a0a55)":"#1a1a22",border:"2px solid #cc88ff",opacity:e?.ready?.s2?1:.5},()=>i.current.skill2=!0,b.s2||0,M.second.name),w(t==="ostronauti"?"rocket":"up",{right:L?120:18,bottom:16,width:n?78:70,height:n?78:70,fontSize:22,background:"radial-gradient(circle,#33ddff44,#0a3a6a)",border:"2px solid #7fd7ffaa"},()=>i.current.jump=!0,0,"Pular · toque de novo no ar para "+M.airName)]})}function Nh({item:i}){return E.jsx("div",{className:"item-power",children:i.slot==="arma"?E.jsxs(E.Fragment,{children:[E.jsxs("span",{"aria-label":`Soco: mais ${i.atk}`,title:"Soco",children:[E.jsx(it,{name:"fist"}),E.jsxs("strong",{children:["+",i.atk]})]}),E.jsxs("span",{"aria-label":`Especial: mais ${Zo(i)}`,title:"Especial",children:[E.jsx(it,{name:"bolt"}),E.jsxs("strong",{children:["+",Zo(i)]})]})]}):E.jsxs("span",{"aria-label":`Defesa: mais ${i.def}`,title:"Defesa",children:[E.jsx(it,{name:"shield"}),E.jsxs("strong",{children:["+",i.def]})]})})}function Yf({hud:i,inputRef:e,onClose:t}){if(!i)return null;const n=i.equipped,s={comum:"Comum",magico:"Mágico",raro:"Raro",excelente:"Excelente",lendario:"Lendário"},r=(a,o)=>{const c=n[a];return E.jsxs("div",{style:{flex:1,border:`2px solid ${c?c.rarityHex:"#333"}`,borderRadius:10,padding:"8px 6px",textAlign:"center",background:"#0a0a14",minHeight:70},children:[E.jsx("div",{style:{fontSize:9,color:"#888",marginBottom:4,textTransform:"uppercase"},children:o}),c?E.jsxs(E.Fragment,{children:[E.jsx("div",{style:{fontSize:18},children:E.jsx(it,{name:a==="arma"?"swords":"shield"})}),E.jsxs("div",{style:{fontSize:10,color:c.rarityHex,fontWeight:700},children:[c.name,c.plus>0?` +${c.plus}`:""]}),E.jsx("div",{style:{fontSize:9,color:"#aaa"},children:E.jsx(Nh,{item:c})})]}):E.jsx("div",{style:{color:"#444",fontSize:11,paddingTop:16},children:"vazio"})]})};return E.jsx("div",{onClick:t,style:{position:"fixed",inset:0,background:"#000b",zIndex:50,display:"flex",alignItems:"center",justifyContent:"center",padding:14},children:E.jsxs("div",{className:"game-inventory",onClick:a=>a.stopPropagation(),style:{width:"100%",maxWidth:440,maxHeight:"82vh",overflowY:"auto",background:"linear-gradient(160deg,#101828,#080e18)",border:"2px solid #22ff8844",borderRadius:16,padding:14,boxShadow:"0 0 40px #000"},children:[E.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[E.jsxs("h3",{style:{color:"#22ff88",fontFamily:"Georgia,serif",fontSize:17,margin:0},children:[E.jsx(it,{name:"backpack"})," Inventário"]}),E.jsx("button",{"aria-label":"Fechar inventário",onClick:t,style:{background:"#333",border:"none",borderRadius:6,color:"#aaa",padding:"4px 10px",cursor:"pointer",fontSize:14},children:E.jsx(it,{name:"close"})})]}),E.jsx("div",{style:{fontSize:11,color:"#888",marginBottom:6},children:"Equipamento Atual"}),E.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[r("arma","Arma"),r("armadura","Armadura")]}),E.jsxs("div",{style:{fontSize:11,color:"#888",marginBottom:6},children:["Mochila (",i.inventory?.length||0,"/24)"]}),(!i.inventory||i.inventory.length===0)&&E.jsx("div",{style:{color:"#555",fontSize:12,textAlign:"center",padding:"18px 0"},children:"Nenhum item — derrote inimigos para conseguir loot!"}),E.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:(i.inventory||[]).map(a=>E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"7px 9px",border:`1px solid ${a.rarityHex}55`,borderRadius:9,background:"#0a0a1488"},children:[E.jsx("span",{style:{fontSize:18},children:E.jsx(it,{name:a.slot==="arma"?"swords":"shield"})}),E.jsxs("div",{style:{flex:1},children:[E.jsxs("div",{style:{fontSize:15,color:a.rarityHex,fontWeight:700},children:[a.name,a.plus>0&&E.jsxs("span",{style:{color:"#ffcc33"},children:[" +",a.plus]})]}),E.jsxs("div",{style:{fontSize:10,color:"#888"},children:[s[a.rarity]," · Nível ",a.lvl,E.jsx(Nh,{item:a})]})]}),e&&E.jsxs(E.Fragment,{children:[E.jsx("button",{"aria-label":`Equipar ${a.name}`,onClick:()=>e.current.equipItem=a.uid,style:{padding:"4px 9px",borderRadius:6,border:"1px solid #33ff99",background:"#33ff9922",color:"#33ff99",fontSize:10,fontWeight:700,cursor:"pointer"},children:E.jsx(it,{name:"check",size:19})}),E.jsx("button",{"aria-label":`Vender ${a.name}`,onClick:()=>e.current.sellItem=a.uid,style:{padding:"4px 7px",borderRadius:6,border:"1px solid #ffcc3355",background:"#ffcc3311",color:"#ffcc33",fontSize:10,cursor:"pointer"},children:E.jsx(it,{name:"coins",size:19})})]})]},a.uid))})]})})}function xb({onPick:i,onBack:e}){const[t,n]=et.useState(null),s=et.useRef(null),r=t&&Lo[t];return et.useEffect(()=>{t&&s.current?.showModal()},[t]),E.jsxs("main",{className:"robot-picker game-themed-screen",children:[E.jsx("header",{children:E.jsx("button",{className:"game-toolbar-button",onClick:e,children:"Menu"})}),E.jsx("div",{className:"robot-picker-grid","aria-label":"Escolha seu robô",children:Fh.map(a=>{const o=Lo[a];return E.jsxs("button",{className:"robot-picker-card","aria-label":o.name,style:{borderColor:o.accentColor},onClick:()=>n(a),children:[E.jsx("img",{src:Oh(a),alt:"",draggable:!1}),E.jsx("span",{children:o.name})]},a)})}),E.jsx("dialog",{ref:s,className:"robot-picker-dialog",onClose:()=>n(null),children:r&&t&&E.jsxs(E.Fragment,{children:[E.jsx("h2",{children:r.name}),E.jsx(Lp,{id:t},t),E.jsxs("button",{className:"game-toolbar-button",autoFocus:!0,onClick:()=>i(t),children:[E.jsx(it,{name:"play"})," Iniciar jornada"]}),E.jsx("button",{className:"game-toolbar-button",onClick:()=>s.current?.close(),children:"Voltar"})]})})]})}const Dh={arrival:"A célula ficou no alto! Pule e toque no foguete de novo no ar. Depois, traga a célula até mim.",return:"Você achou a célula! Vamos acender o farol."},Lr=()=>typeof window.SpeechSynthesisUtterance=="function"&&!!window.speechSynthesis;function Fn(i){if(!Lr())return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(i);e.lang="pt-BR",e.rate=.9,window.speechSynthesis.speak(e)}function _b({clsId:i,onBack:e,profile:t,onProgress:n,onQuality:s}){const r=et.useRef({inventory:t.inventory,equipped:t.equipped,level:t.level,xp:t.xp,coins:t.coins,bossProgress:t.bossProgress,missions:t.missions,world:t.world,currentZone:t.currentZone}),a=et.useRef({sprint:!1,readingJournal:!1,readingTower:!1,towerAction:null,mapOpen:!1,travel:!1,pinRequest:null,cancelGlide:!1,mx:0,my:0,lookDX:0,lookDY:0,looking:!1,dismissedCelebration:t.world.stage==="lit",jump:!1,interact:!1,continueDialogue:!1,punches:0,skill1:!1,skill2:!1,equipItem:null,sellItem:null,summonBoss:!1,keys:{}}),o=et.useRef(null),c=et.useRef({w:360,h:640}),l=et.useRef(null),[u,d]=et.useState(null),[h,f]=et.useState(!1),m=t.quality,v=et.useRef(m);v.current=m;const[p,g]=et.useState(!1),_=!0,[M,b]=et.useState(t.world.stage==="lit"),[L,w]=et.useState(!1),[U,x]=et.useState(!1),[P,S]=et.useState(!1),[T,O]=et.useState(null),F=et.useRef(null),R=u?.plaza;et.useEffect(()=>{const W=Ee=>{a.current.keys[Ee.key.toLowerCase()]=!0,Ee.key===" "&&(Ee.repeat||(a.current.jump=!0),Ee.preventDefault()),Ee.key.toLowerCase()==="j"&&!Ee.repeat&&a.current.punches++,Ee.key==="i"&&!Ee.repeat&&f(me=>!me)},ue=Ee=>{a.current.keys[Ee.key.toLowerCase()]=!1};window.addEventListener("keydown",W),window.addEventListener("keyup",ue);const ce=setInterval(()=>{o.current&&d(o.current)},140);return()=>{window.removeEventListener("keydown",W),window.removeEventListener("keyup",ue),clearInterval(ce)}},[_]);const C=R?.stage==="return"?Dh.return:Dh.arrival;et.useEffect(()=>()=>{Lr()&&window.speechSynthesis.cancel()},[]);const N=R?.stage==="lit"&&!M;function k(W){Object.assign(a.current,{readingJournal:W,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:!1}),S(W),W||F.current?.focus({preventScroll:!0})}const B=R?.stage==="lit"&&!N,{portals:G,pin:ie,returned:le,tower:ye}=t.world,J=ye.stage==="offer"?rn.offer:ye.stage==="turnIn"||ye.stage==="chest"?rn.turnIn:ye.stage==="done"?rn.done:rn.collect,_e=ye.stage==="done"?If(t.world):null,ve={offer:"Fale com Tico",collect:"Engrenagens "+ye.gears.length+"/"+rn.gears.length,turnIn:"Volte para Tico",chest:"Abra o baú",done:t.world.portRings<bn.rings.length?"Vá ao Porto Espacial":"Relógio consertado"}[ye.stage];function X(){Object.assign(a.current,{readingTower:!0,mx:0,my:0,lookDX:0,lookDY:0,jump:!1,keys:{}}),x(!0),Fn(J)}const te=R?.nearPortal??-1,se=te===4||ie!==te&&G.includes(ie)?ie:4,Re=B&&te>=0&&se!==te&&G.includes(se),ge=B?Ks(R.x,R.z):null,re=[5,8,7,1,2].indexOf(ge??-1);let be=le?"Explore o mapa":G.includes(1)?"Volte pelo portal":"Siga as luzes até a torre";ge===1?be=ve:_e&&(ge===bn.region||t.world.portRings<bn.rings.length)&&(be=_e.goal),re>=0&&!t.bossProgress.regional.includes(re)&&(re!==3||ye.stage==="done")&&(re!==1||t.world.portRings===bn.rings.length)&&(be=er[re].hint);const Me=Xf[i];return E.jsxs("div",{className:"game-play-screen",style:{position:"fixed",inset:0,overflow:"hidden",background:"#7bceef"},children:[E.jsx(mb,{clsId:i,inputRef:a,hudRef:o,overlayRef:l,sizeRef:c,qualityRef:v,plazaMode:_,progress:r,onProgress:n}),E.jsx("canvas",{ref:l,style:{position:"absolute",inset:0,zIndex:2,pointerEvents:"none"}}),u?.bossActive&&E.jsxs("div",{className:"regional-health",children:[E.jsx(it,{name:"shield",size:18}),E.jsx("meter",{"aria-label":"Vida do robô",min:0,max:u.maxHp,value:Math.max(0,u.hp)})]}),u?.debugReport&&E.jsx("output",{className:"game-debug",children:u.debugReport}),E.jsxs("div",{className:"plaza-goal",children:[E.jsx("strong",{children:B?Fi[Ks(R.x,R.z)]:"Praça do Farol"}),E.jsx("div",{children:B?E.jsxs(E.Fragment,{children:[E.jsx(it,{name:le?"check":G.includes(1)?"orbit":"clock"})," ",be]}):WM[R?.stage??"arrival"]})]}),B&&!U&&!T&&E.jsx(aM,{x:R.x,z:R.z,visited:t.world.explored,pin:ie,open:L,onPin:W=>{a.current.pinRequest=W},onOpen:W=>{Object.assign(a.current,{mapOpen:W,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:!1}),w(W)}}),B&&R.airborne&&!L&&E.jsxs("div",{className:"adventure-flight",children:[E.jsx(it,{name:R.gliding?"wind":"rocket"}),E.jsx("meter",{"aria-label":"Energia do jato",min:0,max:1,value:R.fuel})]}),Re&&!U&&!L&&!T&&R.regionalGuide<0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.travel=!0,Fn("Vamos para "+Fi[se])},children:[E.jsx(it,{name:"orbit"})," ",Fi[se]]}),!L&&!P&&!T&&!U&&!R?.talking&&!N&&E.jsx(gb,{inputRef:a,hud:u,clsId:i,plazaMode:_,exploring:B}),B&&!L&&!U&&R.nearGuide&&!(R.nearChest&&ye.stage==="chest")&&E.jsxs("button",{className:"plaza-talk",onClick:X,children:[E.jsx(it,{name:"speech",size:22})," Falar com Tico"]}),B&&!L&&!U&&R.nearChest&&ye.stage==="chest"&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.towerAction="chest"},children:[E.jsx(it,{name:"backpack",size:22})," Abrir baú"]}),P&&E.jsx(K2,{world:t.world,onClose:()=>k(!1),onVoice:Fn,onPin:W=>{a.current.pinRequest=W}}),B&&!L&&!U&&!T&&!u?.bossActive&&R.regionalGuide>=0&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{const W=wu[R.regionalGuide];Object.assign(a.current,{readingTower:!0,keys:{},mx:0,my:0,jump:!1}),O(W),Fn(W.line)},children:[E.jsx(it,{name:"speech",size:22})," Conversar"]}),T&&E.jsxs("section",{className:"plaza-dialogue",role:"dialog","aria-label":"Conversa com o guia",children:[E.jsx("strong",{children:T.name}),E.jsx("p",{children:T.line}),E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir guia",onClick:()=>Fn(T.line),children:E.jsx(it,{name:"volume",size:22})})," ",E.jsx("button",{className:"game-toolbar-button",onClick:()=>{a.current.readingTower=!1,O(null)},children:"Continuar"})]}),U&&E.jsxs("section",{className:"plaza-dialogue",role:"dialog","aria-label":"Conversa com Tico",children:[E.jsxs("strong",{children:[rn.npc," · ",rn.title]}),E.jsx("p",{children:J}),E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir Tico de novo",onClick:()=>Fn(J),children:E.jsx(it,{name:"volume",size:22})})," ",E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.readingTower=!1,a.current.towerAction="guide",Lr()&&window.speechSynthesis.cancel(),x(!1)},children:[E.jsx(it,{name:"check"})," ",ye.stage==="offer"?"Vamos lá":ye.stage==="turnIn"?"Entregar engrenagens":"Continuar"]})]}),R?.canTalk&&!R.talking&&(R.stage==="arrival"||R.stage==="return")&&E.jsxs("button",{className:"plaza-talk",onClick:()=>{a.current.mx=0,a.current.my=0,a.current.interact=!0,Fn(C)},children:[E.jsx(it,{name:"speech",size:22})," Conversar"]}),R?.talking&&E.jsxs("section",{className:"plaza-dialogue","aria-label":"Conversa com Lumi",children:[E.jsx("strong",{children:"Lumi"}),E.jsx("p",{children:C}),Lr()&&E.jsx("button",{className:"game-toolbar-button","aria-label":"Ouvir Lumi de novo",onClick:()=>Fn(C),children:E.jsx(it,{name:"volume",size:22})})," ",E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.continueDialogue=!0,Lr()&&window.speechSynthesis.cancel()},children:[E.jsx(it,{name:R.stage==="arrival"?"rocket":"bolt"})," ",R.stage==="arrival"?"Vamos lá":"Acender farol"]})]}),N&&E.jsxs("section",{className:"plaza-dialogue plaza-finish","aria-label":"Missão concluída",role:"status",children:[E.jsxs("strong",{children:[E.jsx(it,{name:"check"})," Missão concluída"]}),E.jsx("p",{children:"As luzes mostram o caminho até a Torre do Tempo. Encontre o portal para voltar!"}),E.jsx("div",{children:E.jsxs("button",{className:"game-toolbar-button",onClick:()=>{a.current.dismissedCelebration=!0,b(!0),Fn("Siga as luzes até a Torre do Tempo! Na rampa, pule e toque de novo no foguete para planar.")},children:[E.jsx(it,{name:"clock"})," Encontrar a torre"]})})]}),h&&E.jsx(Yf,{hud:u??t,inputRef:a,onClose:()=>f(!1)}),E.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,height:42,background:"linear-gradient(180deg,#000000cc,#00000000)",display:"flex",alignItems:"center",padding:"0 10px",gap:8,zIndex:5},children:[E.jsx("span",{style:{color:Me.glow,fontWeight:900,fontSize:14,fontFamily:"Georgia,serif"},children:Me.name}),E.jsx("div",{style:{flex:1}}),!N&&!U&&!T&&!R?.talking&&E.jsxs("button",{ref:F,className:"game-toolbar-button journal-trigger","aria-label":"Diário de Missões",onClick:()=>k(!0),children:[E.jsx(it,{name:"check",size:19})," Diário"]}),E.jsx("button",{className:"game-toolbar-button",onClick:()=>g(W=>!W),"aria-expanded":p,"aria-label":"Qualidade gráfica",children:E.jsx(it,{name:"settings"})}),E.jsx("button",{className:"game-toolbar-button",onClick:()=>f(W=>!W),"aria-label":"Inventário",children:E.jsx(it,{name:"backpack"})}),E.jsx("button",{onClick:e,className:"game-toolbar-button",children:"Sair"})]}),p&&E.jsx("div",{className:"game-quality-options","aria-label":"Qualidade gráfica",children:kf.map(W=>E.jsx("button",{className:"game-toolbar-button","aria-pressed":m===W,onClick:()=>{s(W),g(!1)},children:VM[W]},W))}),!_]})}function $f(){return E.jsx("div",{className:"city-artwork","aria-hidden":"true",children:E.jsx("img",{src:HM,alt:"",draggable:!1,fetchPriority:"high"})})}function vb({profile:i,onBattle:e,onCharacters:t,onSave:n,onBosses:s,onCityMap:r,onPowers:a}){const[o,c]=et.useState(!1),[l,u]=et.useState(!1);return E.jsxs("main",{className:"game-home",children:[E.jsxs("header",{className:"game-home-header",children:[E.jsxs("button",{className:"game-home-account",onClick:()=>c(!0),"aria-label":"Abrir conta",children:[E.jsx(it,{name:"robot",size:24}),E.jsxs("span",{className:"game-profile-name",children:[i.nickname,E.jsxs("span",{className:"game-profile-level",children:[E.jsx("strong",{"aria-label":`Nível ${i.level}`,children:i.level}),E.jsx("progress",{"aria-label":"Experiência",max:Io(i.level),value:i.xp})]})]}),E.jsx(it,{name:"settings",size:18})]}),E.jsxs("div",{className:"game-home-wallet",children:[E.jsxs("span",{"aria-label":`${i.energy} de energia`,children:[E.jsx(it,{name:"bolt"})," ",i.energy]}),E.jsxs("span",{"aria-label":`${i.coins} moedas`,children:[E.jsx(it,{name:"coins"})," ",i.coins]}),E.jsxs("span",{"aria-label":`${i.gems} gemas`,children:[E.jsx(it,{name:"gem"})," ",i.gems]})]})]}),E.jsxs("section",{className:"game-home-main",children:[E.jsx("h1",{className:"game-sr-only",children:"Robôs do Lucca"}),E.jsx($f,{}),E.jsxs("button",{className:"game-home-play",onClick:e,children:[E.jsx(it,{name:"play"})," Jogar"]}),E.jsxs("nav",{"aria-label":"Explorar o jogo",className:"game-home-links",children:[E.jsxs("button",{onClick:t,children:[E.jsx(it,{name:"robot"})," Robôs"]}),E.jsxs("button",{onClick:()=>u(!0),children:[E.jsx(it,{name:"backpack"})," Inventário"]}),E.jsxs("button",{onClick:r,children:[E.jsx(it,{name:"map"})," Cidade"]}),E.jsxs("button",{onClick:a,children:[E.jsx(it,{name:"bolt"})," Poderes"]}),E.jsxs("button",{onClick:s,children:[E.jsx(it,{name:"skull"})," Chefões"]})]})]}),l&&E.jsx(Yf,{hud:i,onClose:()=>u(!1)}),o&&E.jsx(jf,{profile:i,onSave:n,close:()=>c(!1)})]})}function Uh(){return E.jsxs("main",{className:"game-home game-boot","aria-busy":"true",children:[E.jsx($f,{}),E.jsxs("div",{role:"status",children:[E.jsx(it,{name:"rocket",size:26})," Carregando"]})]})}function bb(){const[i,e]=et.useState("loading"),[t,n]=et.useState(null),[s,r]=et.useState("menu"),[a,o]=et.useState(null),c=et.useRef(null);et.useEffect(()=>{const m=v=>{(!(v.target instanceof Element)||!v.target.closest('input, textarea, [contenteditable="true"]'))&&v.preventDefault()};return document.addEventListener("contextmenu",m),()=>document.removeEventListener("contextmenu",m)},[]);const[l,u]=et.useState("");et.useEffect(()=>{let m=!0;return BM().then(v=>{m&&(c.current=v,n(v),e("ready"))}).catch(()=>{m&&u("Não foi possível abrir o progresso neste navegador. Os dados anteriores foram preservados.")}),()=>{m=!1}},[]);const d=et.useCallback(m=>{const p={...c.current,...m,lastSavedAt:Date.now()};return c.current=p,n(p),Wf(p).catch(g=>{throw u(g instanceof Error&&g.message.startsWith("Outra aba")?g.message:"Não foi possível gravar neste aparelho. Você pode copiar o progresso desta sessão antes de reabrir."),g})},[]),h=et.useCallback(m=>{d(m).catch(()=>{})},[d]);if(l)return E.jsx("main",{className:"progress-backdrop",children:E.jsxs("section",{className:"progress-settings",role:"alert",children:[E.jsx("h2",{children:"Progresso"}),E.jsx("p",{children:l}),t&&E.jsxs("details",{children:[E.jsx("summary",{children:"Resgatar a partida desta sessão"}),E.jsx(jf,{profile:t,onSave:d,close:()=>location.reload()})]}),E.jsx("button",{onClick:()=>location.reload(),children:"Reabrir o jogo"})]})});if(i==="loading")return E.jsx(Uh,{});if(!t)return E.jsx(Uh,{});if(s==="bosses")return E.jsx($M,{onBack:()=>r("menu"),regional:t.bossProgress.regional});if(s==="citymap")return E.jsx(KM,{onBack:()=>r("menu")});if(s==="powers")return E.jsx(eb,{onBack:()=>r("menu")});const f=m=>{const v=t.world.stage==="lit"?m:"ostronauti";h({selectedRobot:v}),o(v),r("game")};return s==="menu"?E.jsx(vb,{profile:t,onBattle:()=>f(t.world.stage==="lit"?t.selectedRobot:"ostronauti"),onCharacters:()=>r("picker"),onSave:d,onBosses:()=>r("bosses"),onCityMap:()=>r("citymap"),onPowers:()=>r("powers")}):s==="picker"?E.jsx(xb,{onPick:f,onBack:()=>r("menu")}):E.jsx(_b,{profile:t,clsId:a,onProgress:h,onQuality:m=>h({quality:m}),onBack:()=>r("menu")})}export{bb as default};
