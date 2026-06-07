import { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { CHARACTER_DATA, MENU_CHAR_ORDER } from './data/characters';
import BossScreen from './components/BossScreen';
import CityMapScreen from './components/CityMapScreen';
import PowersScreen from './components/PowersScreen';

const CLASSES = {
  espinhoso:   {name:"Espinhoso",       raro:true,  color:0x228833,glow:"#44ff88",role:"Defensor",   power:"Barreira Espinhosa",  s1:"⚡",s2:"💥"},
  senhorTempo: {name:"Senhor do Tempo", raro:true,  color:0x1a3a8a,glow:"#44aaff",role:"Manipulador",power:"Manipulação Temporal",s1:"🕐",s2:"⏸️"},
  ostronauti:  {name:"Ostronauti",      raro:true,  color:0x2255cc,glow:"#22ddff",role:"Ofensivo",   power:"Propulsor Galáctico", s1:"💪",s2:"🌍"},
  martelaca:   {name:"Martelaça",       raro:false, color:0xddaa22,glow:"#ffdd44",role:"Guerreiro",  power:"Impacto Sísmico",     s1:"🔨",s2:"⚙️"},
  lancaChamas: {name:"Lança Chamas",    raro:false, color:0xcc2200,glow:"#ff6600",role:"Especialista",power:"Chuva de Fogo",      s1:"🔥",s2:"🌋"},
  cabecaDura:  {name:"Cabeça Dura",     raro:false, color:0x3355bb,glow:"#55aaff",role:"Tanque",     power:"Escudo Impenetrável", s1:"🗿",s2:"🛡️"},
  magico:      {name:"Mágico",          raro:false, color:0x7722aa,glow:"#cc44ff",role:"Conjurador", power:"Esferas de Energia",  s1:"💫",s2:"🌫️"},
} as const;
type ClassId = keyof typeof CLASSES;
const expNeed = (l: number) => Math.floor(55*Math.pow(l,1.45));

const SAVE_KEY='rdl:profile:active';
const PROFILE_SCHEMA_VERSION=1;
const FREE_ROBOTS: ClassId[]=['magico','martelaca','lancaChamas','cabecaDura'];

function storageGet(k: string): string|null { try { return localStorage.getItem(k); } catch(e) { return null; } }
function storageSet(k: string, v: string): void { try { localStorage.setItem(k,v); } catch(e) {} }
function storageDel(k: string): void { try { localStorage.removeItem(k); } catch(e) {} }

interface Profile {
  schemaVersion: number; userId: string; nickname: string; isGuest: boolean; provider: string;
  createdAt: number; lastSavedAt: number; level: number; xp: number; coins: number; gems: number;
  energy: number; selectedRobot: ClassId; unlockedRobots: ClassId[];
  inventory: Item[]; equipped: {arma: Item|null; armadura: Item|null};
  missions: {currentIdx: number; completed: string[]};
  currentZone: string; bossProgress: {defeatedIdx: number};
}
interface Item { uid: string; slot: "arma"|"armadura"; name: string; rarity: string; rarityColor: number; rarityHex: string; plus: number; atk: number; def: number; lvl: number; }

function createGuestProfile(nickname='Lucca'): Profile {
  const now=Date.now();
  return {
    schemaVersion:PROFILE_SCHEMA_VERSION,
    userId:'guest_'+Math.random().toString(36).slice(2,10),
    nickname:String(nickname||'Convidado').slice(0,20),
    isGuest:true,provider:'guest',createdAt:now,lastSavedAt:now,
    level:1,xp:0,coins:0,gems:5,energy:30,
    selectedRobot:FREE_ROBOTS[0],
    unlockedRobots:[...FREE_ROBOTS,'espinhoso','senhorTempo','ostronauti'],
    inventory:[],equipped:{arma:null,armadura:null},
    missions:{currentIdx:0,completed:[]},
    currentZone:'centro',bossProgress:{defeatedIdx:-1}
  };
}
function migrateProfile(p: any): Profile|null {
  if(!p||typeof p!=='object')return null;
  const def=createGuestProfile(p.nickname);
  return {...def,...p,schemaVersion:PROFILE_SCHEMA_VERSION,equipped:{...def.equipped,...(p.equipped||{})},missions:{...def.missions,...(p.missions||{})},bossProgress:{...def.bossProgress,...(p.bossProgress||{})}};
}
function updateProgress(profile: Profile, patch: Partial<Profile>={}): Profile {
  if(!profile)return profile;
  const next={...profile,...patch} as Profile;
  if(patch.equipped)next.equipped={...(profile.equipped||{}),...patch.equipped} as Profile['equipped'];
  if(patch.missions)next.missions={...(profile.missions||{}),...patch.missions} as Profile['missions'];
  if(patch.bossProgress)next.bossProgress={...(profile.bossProgress||{}),...patch.bossProgress};
  return next;
}
function loadProfile(): Profile|null {
  try{const raw=storageGet(SAVE_KEY);if(!raw)return null;const parsed=JSON.parse(raw);return migrateProfile(parsed);}catch(e){return null;}
}
function saveProfile(p: Profile): void {
  if(!p)return;const out={...p,lastSavedAt:Date.now()};try{storageSet(SAVE_KEY,JSON.stringify(out));}catch(e){}
}
function clearProfile(): void { storageDel(SAVE_KEY); }

const RARITIES=[
  {id:"comum",name:"Comum",color:0xcccccc,hex:"#cccccc",w:55,m:1},
  {id:"magico",name:"Mágico",color:0x5599ff,hex:"#5599ff",w:26,m:1.7},
  {id:"raro",name:"Raro",color:0xffcc33,hex:"#ffcc33",w:13,m:2.6},
  {id:"excelente",name:"Excelente",color:0x33ff99,hex:"#33ff99",w:5,m:3.8},
  {id:"lendario",name:"Lendário",color:0xff5599,hex:"#ff5599",w:1,m:6},
];
const WNAMES=["Garra de Plasma","Canhão Iônico","Espinho de Aço","Martelo Quântico","Lâmina de Fogo","Cetro Arcano","Foguete de Combate","Lança Espiral"];
const ANAMES=["Placa de Nanobô","Escudo Biofílico","Casco Reforçado","Armadura Espinhosa","Veste de Chamas","Casaco Temporal","Traje Espacial","Blindagem Verde"];
function rollLoot(lvl: number): Item {
  const tot=RARITIES.reduce((s,r)=>s+r.w,0);let rv=Math.random()*tot;
  const rar=RARITIES.find(r=>{if(rv<r.w)return true;rv-=r.w;return false;})||RARITIES[0];
  const isW=Math.random()<0.5;const base=Math.max(4,Math.floor(lvl*1.8*rar.m));
  const plus=Math.random()<0.3?Math.floor(Math.random()*5)+1:0;const val=base+plus*Math.ceil(base*0.2);
  return{uid:Math.random().toString(36).slice(2),slot:isW?"arma":"armadura",name:(isW?WNAMES:ANAMES)[Math.floor(Math.random()*8)],rarity:rar.id,rarityColor:rar.color,rarityHex:rar.hex,plus,atk:isW?val:0,def:isW?0:val,lvl};
}

const ZONES=[
  {id:"centro",  name:"Cidade Central",    fog:0xbfeef5,amb:0xeaf6ff,bounds:{x1:-18,x2:18,z1:-18,z2:18}, lvl:1,color:"#22ff88",tint:"#0e3a18"},
  {id:"tempo",   name:"Torre do Tempo",     fog:0x9aa8d8,amb:0xd2dcff,bounds:{x1:-70,x2:-18,z1:-70,z2:18},lvl:2,color:"#5588ff",tint:"#15183a"},
  {id:"vulcao",  name:"Distrito Vulcânico", fog:0xe0a060,amb:0xffd9a0,bounds:{x1:-18,x2:70,z1:18,z2:70}, lvl:3,color:"#ff5522",tint:"#3a1408"},
  {id:"espaco",  name:"Porto Espacial",     fog:0x90b8d0,amb:0xcfe6ff,bounds:{x1:18,x2:70,z1:-70,z2:-18},lvl:2,color:"#33ccff",tint:"#0a2438"},
  {id:"espinhos",name:"Vale dos Espinhos",  fog:0xa8c870,amb:0xddf0b0,bounds:{x1:-70,x2:-18,z1:18,z2:70},lvl:2,color:"#88dd33",tint:"#13320a"},
];
const WILD={id:"wild",name:"Território Selvagem",fog:0xbfeef5,amb:0xeaf6ff,lvl:1,color:"#aaffcc",tint:"#0e2a18"};
function getZoneAt(x: number,z: number){return ZONES.find(zn=>x>=zn.bounds.x1&&x<=zn.bounds.x2&&z>=zn.bounds.z1&&z<=zn.bounds.z2)||WILD;}

const MISSION_LIST=[
  {text:"Derrote 3 inimigos",type:"kill",target:3,rew:{exp:60,zen:40}},
  {text:"Colete 3 itens",type:"item",target:3,rew:{exp:80,zen:55}},
  {text:"Explore a Torre do Tempo",type:"zone",target:"tempo",rew:{exp:100,zen:80}},
  {text:"Derrote 8 inimigos",type:"kill",target:8,rew:{exp:150,zen:100}},
  {text:"Explore o Dist. Vulcânico",type:"zone",target:"vulcao",rew:{exp:120,zen:90}},
  {text:"Acumule 300 Zen",type:"zen",target:300,rew:{exp:90,zen:20}},
  {text:"Explore o Porto Espacial",type:"zone",target:"espaco",rew:{exp:100,zen:80}},
  {text:"Colete 6 itens",type:"item",target:6,rew:{exp:160,zen:120}},
  {text:"Derrote 15 inimigos",type:"kill",target:15,rew:{exp:280,zen:180}},
];

const COL=(c: number)=>new THREE.Color(c);
function MAT(color: number,o: any={}){const m=new THREE.MeshPhongMaterial({color,shininess:o.shin??34,specular:o.spec??0x2a2a2a});if(o.emissive!==undefined){m.emissive=COL(o.emissive);m.emissiveIntensity=o.emissiveIntensity??1;}if(o.transparent){m.transparent=true;m.opacity=o.opacity??1;}if(o.side!==undefined)m.side=o.side;return m;}
function LMAT(color: number,o: any={}){const m=new THREE.MeshLambertMaterial({color});if(o.emissive!==undefined){m.emissive=COL(o.emissive);m.emissiveIntensity=o.emissiveIntensity??1;}if(o.transparent){m.transparent=true;m.opacity=o.opacity??1;}if(o.side!==undefined)m.side=o.side;if(o.map)m.map=o.map;return m;}
function GMAT(color: number,o: any={}){const m=new THREE.MeshBasicMaterial({color,toneMapped:false});if(o.transparent){m.transparent=true;m.opacity=o.opacity??1;}if(o.side!==undefined)m.side=o.side;if(o.map)m.map=o.map;return m;}
const B=(w: number,h: number,d: number)=>new THREE.BoxGeometry(w,h,d);
const CY=(a: number,b: number,h: number,s=12)=>new THREE.CylinderGeometry(a,b,h,s);
const SP=(r: number,w=12,h=12)=>new THREE.SphereGeometry(r,w,h);
const CN=(r: number,h: number,s=12)=>new THREE.ConeGeometry(r,h,s);
const TO=(r: number,t: number,rs=8,ts=16)=>new THREE.TorusGeometry(r,t,rs,ts);
function MK(geo: THREE.BufferGeometry,mat: THREE.Material,px: number,py: number,pz: number,rx=0,ry=0,rz=0){const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);m.rotation.set(rx,ry,rz);m.castShadow=true;return m;}
function GRP(px=0,py=0,pz=0){const g=new THREE.Group();g.position.set(px,py,pz);return g;}

function buildEspinhoso(){
  const g=new THREE.Group();
  const grn=MAT(0x2a8833,{shin:50}),yel=MAT(0xd4a817,{shin:60}),red_=MAT(0xcc2200),spk=GMAT(0x55ffdd),eye=GMAT(0xff3322),dk=MAT(0x111111,{shin:80});
  g.add(MK(B(1.3,1.0,0.82),grn,0,1.35,0));g.add(MK(B(1.36,0.28,0.88),yel,0,1.9,0));g.add(MK(B(1.36,0.28,0.88),red_,0,0.88,0));
  g.add(MK(B(0.88,0.34,0.06),dk,0,1.35,0.44));for(let i=-2;i<=2;i++)g.add(MK(B(0.05,0.28,0.04),MAT(0x444444),i*0.16,1.35,0.47));
  g.add(MK(SP(0.11,8,8),eye,-0.28,1.52,0.44));g.add(MK(SP(0.11,8,8),eye,0.28,1.52,0.44));
  const head=GRP(0,2.08,0);g.add(head);head.add(MK(B(1.22,0.58,0.78),grn,0,0,0));
  for(let i=0;i<7;i++){const sx=(i<5?(i-2)*0.22:(i===5?-0.33:0.33));head.add(MK(CN(0.1,0.62,6),spk,sx,0.56,0));}
  for(const s of[-1,1])for(let j=0;j<3;j++){const sv=MK(CN(0.085,0.5,6),spk,s*0.66,0.18-j*0.2,0);sv.rotation.z=-s*Math.PI/2.4;head.add(sv);}
  const armL=GRP(-0.88,1.78,0);g.add(armL);armL.add(MK(B(0.34,0.68,0.34),grn,0,-0.34,0));armL.add(MK(B(0.42,0.28,0.42),yel,0,-0.74,0));
  const armR=GRP(0.88,1.78,0);g.add(armR);armR.add(MK(B(0.34,0.68,0.34),grn,0,-0.34,0));armR.add(MK(B(0.42,0.28,0.42),yel,0,-0.74,0));
  const legL=GRP(-0.36,0.8,0);g.add(legL);legL.add(MK(CY(0.26,0.3,0.82,12),dk,0,-0.41,0));legL.add(MK(CY(0.13,0.13,0.84,8),MAT(0x777777),0,-0.41,0));
  const legR=GRP(0.36,0.8,0);g.add(legR);legR.add(MK(CY(0.26,0.3,0.82,12),dk,0,-0.41,0));legR.add(MK(CY(0.13,0.13,0.84,8),MAT(0x777777),0,-0.41,0));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:grn};return g;
}
function buildSenhorTempo(){
  const g=new THREE.Group();
  const sil=MAT(0xc2d2e2,{shin:90,spec:0x888888}),blu=MAT(0x1a3a8a),gld=MAT(0xe4b427,{shin:100,spec:0xaaaaaa}),glw=GMAT(0x55ff99);
  g.add(MK(B(0.58,1.05,0.42),sil,0,1.52,0));g.add(MK(CY(0.22,1.32,2.3,16),blu,0,0.82,0));
  const armL=GRP(-0.62,2.02,0);g.add(armL);armL.add(MK(CY(0.12,0.12,0.82,8),sil,0,-0.41,0));armL.add(MK(SP(0.14,8,8),sil,0,-0.86,0));
  const armR=GRP(0.62,2.02,0);g.add(armR);armR.add(MK(CY(0.12,0.12,0.82,8),sil,0,-0.41,0));armR.add(MK(SP(0.14,8,8),sil,0,-0.86,0));
  const legL=GRP(-0.16,0.9,0);g.add(legL);legL.add(MK(CY(0.11,0.11,0.9,8),sil,0,-0.45,0));legL.add(MK(B(0.22,0.1,0.36),MAT(0x111122),0,-0.95,0.05));
  const legR=GRP(0.16,0.9,0);g.add(legR);legR.add(MK(CY(0.11,0.11,0.9,8),sil,0,-0.45,0));legR.add(MK(B(0.22,0.1,0.36),MAT(0x111122),0,-0.95,0.05));
  const head=GRP(0,2.48,0);g.add(head);head.add(MK(SP(0.3,14,14),sil,0,0,0));
  head.add(MK(SP(0.09,8,8),glw,-0.13,0.05,0.27));head.add(MK(SP(0.09,8,8),glw,0.13,0.05,0.27));
  head.add(MK(CY(0.0,0.38,1.45,16),blu,0,0.98,0));head.add(MK(CY(0.56,0.6,0.07,16),MAT(0x2244aa),0,0.3,0));
  for(let i=0;i<4;i++){const a=(i/4)*Math.PI*2;head.add(MK(CY(0.065,0.065,0.03,8),gld,Math.sin(a)*0.24,0.65+Math.abs(Math.sin(a))*0.18,Math.cos(a)*0.24));}
  g.add(MK(CY(0.11,0.11,0.04,16),gld,0,1.75,0.22));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:sil};return g;
}
function buildOstronauti(){
  const g=new THREE.Group();
  const blu=MAT(0x2255cc),grn=MAT(0x229944),rd=MAT(0xcc2222),yl=MAT(0xddaa22),vsr=MAT(0x0a0a18,{shin:120,spec:0xaaaaaa}),exh=GMAT(0x66bbff,{transparent:true,opacity:0.8});
  g.add(MK(B(1.02,1.22,0.64),grn,0,1.5,0));g.add(MK(B(1.06,0.38,0.66),blu,0,1.82,0));g.add(MK(B(1.06,0.38,0.66),rd,0,1.16,0));g.add(MK(B(0.38,0.28,0.66),yl,0,1.5,0));
  g.add(MK(SP(0.31,10,10),yl,-0.68,2.06,0));g.add(MK(SP(0.31,10,10),yl,0.68,2.06,0));
  const armL=GRP(-0.72,2.02,0);g.add(armL);armL.add(MK(CY(0.18,0.18,0.72,10),grn,0,-0.36,0));armL.add(MK(SP(0.22,10,10),rd,0,-0.78,0));armL.add(MK(CY(0.14,0.14,0.52,10),blu,0,-1.1,0));
  const armR=GRP(0.72,2.02,0);g.add(armR);armR.add(MK(CY(0.18,0.18,0.72,10),grn,0,-0.36,0));armR.add(MK(SP(0.22,10,10),rd,0,-0.78,0));armR.add(MK(CY(0.14,0.14,0.52,10),blu,0,-1.1,0));
  const legL=GRP(-0.3,0.9,0);g.add(legL);legL.add(MK(CY(0.21,0.21,0.86,10),yl,0,-0.43,0));legL.add(MK(SP(0.23,10,10),rd,0,-0.9,0));legL.add(MK(CY(0.18,0.18,0.6,10),grn,0,-1.2,0));legL.add(MK(B(0.4,0.18,0.56),MAT(0x333344),0,-1.55,0.06));
  const legR=GRP(0.3,0.9,0);g.add(legR);legR.add(MK(CY(0.21,0.21,0.86,10),yl,0,-0.43,0));legR.add(MK(SP(0.23,10,10),rd,0,-0.9,0));legR.add(MK(CY(0.18,0.18,0.6,10),grn,0,-1.2,0));legR.add(MK(B(0.4,0.18,0.56),MAT(0x333344),0,-1.55,0.06));
  const head=GRP(0,2.44,0);g.add(head);head.add(MK(SP(0.42,14,14),MAT(0x334488,{shin:80}),0,0.05,0));head.add(MK(SP(0.36,14,14),MAT(0xeef4ff,{shin:100}),0,0.05,0));
  head.add(MK(SP(0.3,14,14),vsr,0,-0.02,0.16));head.add(MK(SP(0.07,8,8),GMAT(0x44ddff),-0.1,0.02,0.35));head.add(MK(SP(0.07,8,8),GMAT(0x44ddff),0.1,0.02,0.35));
  g.add(MK(CY(0.22,0.3,1.02,10),MAT(0x555566),-0.28,1.2,-0.52));g.add(MK(CY(0.22,0.3,1.02,10),MAT(0x555566),0.28,1.2,-0.52));
  g.add(MK(CN(0.25,0.52,10),exh,-0.28,0.64,-0.52,Math.PI,0,0));g.add(MK(CN(0.25,0.52,10),exh,0.28,0.64,-0.52,Math.PI,0,0));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:grn};return g;
}
function buildMartelaca(){
  const g=new THREE.Group();
  const yl=MAT(0xf5d020,{shin:70}),blu=MAT(0x2255cc),rd=MAT(0xcc2222),spr=MAT(0xbbbbbb,{shin:110,spec:0xaaaaaa});
  const mkS=(p: THREE.Group,n: number,gap: number,r: number)=>{for(let i=0;i<n;i++){const rg=new THREE.Mesh(TO(r,0.048,6,12),spr);rg.rotation.x=Math.PI/2;rg.position.y=-i*gap;rg.castShadow=true;p.add(rg);}};
  const head=GRP(0,2.32,0);g.add(head);head.add(MK(SP(0.38,14,14),yl,0,0,0));
  head.add(MK(CY(0.055,0.055,0.3,6),MAT(0x888888),0,0.36,0));head.add(MK(SP(0.07,6,6),GMAT(0x44aaff),0,0.55,0));
  head.add(MK(B(0.52,0.22,0.05),GMAT(0x3399ff),0,0.02,0.36));
  g.add(MK(B(0.7,0.9,0.52),blu,0,1.55,0));g.add(MK(B(0.55,0.3,0.46),rd,0,1.1,0));g.add(MK(B(0.36,0.24,0.06),GMAT(0xffd700),0,1.66,0.27));
  const armL=GRP(-0.62,2.02,0);g.add(armL);mkS(armL,6,0.132,0.21);armL.add(MK(B(0.18,0.62,0.52),MAT(0x5599dd),0,-0.86,0));
  const armR=GRP(0.62,2.02,0);g.add(armR);mkS(armR,6,0.132,0.21);armR.add(MK(B(0.18,0.62,0.52),MAT(0x5599dd),0,-0.86,0));
  const legL=GRP(-0.22,0.9,0);g.add(legL);mkS(legL,7,0.118,0.19);legL.add(MK(B(0.36,0.18,0.5),rd,0,-0.88,0.05));
  const legR=GRP(0.22,0.9,0);g.add(legR);mkS(legR,7,0.118,0.19);legR.add(MK(B(0.36,0.18,0.5),rd,0,-0.88,0.05));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:blu};return g;
}
function buildLancaChamas(){
  const g=new THREE.Group();
  const dk=MAT(0x140505,{shin:60}),dkrd=MAT(0x2a0a0a,{shin:50}),nrd=GMAT(0xff3311),f1=GMAT(0xff4400),f2=GMAT(0xff9900),f3=GMAT(0xffee33);
  g.add(MK(B(1.24,1.22,0.72),dkrd,0,1.48,0));g.add(MK(B(0.46,1.28,0.76),dk,0,1.48,0));g.add(MK(B(0.34,0.34,0.76),nrd,0,1.88,0));g.add(MK(B(0.34,0.34,0.76),nrd,0,1.1,0));
  g.add(MK(SP(0.38,10,10),dkrd,-0.82,2.0,0));g.add(MK(SP(0.38,10,10),dkrd,0.82,2.0,0));
  const armL=GRP(-0.9,2.0,0);g.add(armL);armL.add(MK(B(0.38,0.75,0.38),dkrd,0,-0.37,0));armL.add(MK(B(0.32,0.6,0.32),MAT(0x1a0404),0,-1.18,0));
  const armR=GRP(0.9,2.0,0);g.add(armR);armR.add(MK(B(0.38,0.75,0.38),dkrd,0,-0.37,0));armR.add(MK(B(0.32,0.6,0.32),MAT(0x1a0404),0,-1.18,0));
  const legL=GRP(-0.32,0.9,0);g.add(legL);legL.add(MK(B(0.36,0.92,0.38),dkrd,0,-0.46,0));legL.add(MK(B(0.44,0.2,0.58),dk,0,-0.95,0.06));
  const legR=GRP(0.32,0.9,0);g.add(legR);legR.add(MK(B(0.36,0.92,0.38),dkrd,0,-0.46,0));legR.add(MK(B(0.44,0.2,0.58),dk,0,-0.95,0.06));
  const head=GRP(0,2.44,0);g.add(head);head.add(MK(SP(0.36,14,14),MAT(0x0e0202),0,0,0));
  head.add(MK(SP(0.11,8,8),GMAT(0xff5522),-0.15,0.06,0.3));head.add(MK(SP(0.11,8,8),GMAT(0xff5522),0.15,0.06,0.3));
  for(let i=-2;i<=2;i++)head.add(MK(B(0.04,0.08,0.04),MAT(0xeeeeee),i*0.065,-0.16,0.32));
  const fire=GRP(0,0.6,0);head.add(fire);fire.add(MK(CN(0.28,0.72,8),f1,0,0.05,0));fire.add(MK(CN(0.18,0.56,8),f2,-0.15,-0.02,0));fire.add(MK(CN(0.18,0.56,8),f2,0.15,-0.02,0));fire.add(MK(CN(0.1,0.42,8),f3,0,0.26,0));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:dkrd,fire};return g;
}
function buildCabecaDura(){
  const g=new THREE.Group();
  const sil=MAT(0xc8d0e0,{shin:90,spec:0x888888}),blu=MAT(0x3355bb),org=MAT(0xdd7722),glw=GMAT(0x55ddff),dk=MAT(0x222233);
  g.add(MK(B(0.82,1.0,0.58),sil,0,1.52,0));g.add(MK(SP(0.36,10,10),blu,-0.58,2.0,0));g.add(MK(SP(0.36,10,10),blu,0.58,2.0,0));
  g.add(MK(SP(0.22,8,8),org,-0.58,1.6,0));g.add(MK(SP(0.22,8,8),org,0.58,1.6,0));g.add(MK(B(0.84,0.3,0.62),blu,0,1.08,0));
  const armL=GRP(-0.66,2.0,0);g.add(armL);armL.add(MK(CY(0.16,0.16,0.75,10),sil,0,-0.37,0));armL.add(MK(SP(0.2,10,10),blu,0,-0.79,0));armL.add(MK(CY(0.13,0.13,0.5,10),sil,0,-1.1,0));
  const armR=GRP(0.66,2.0,0);g.add(armR);armR.add(MK(CY(0.16,0.16,0.75,10),sil,0,-0.37,0));armR.add(MK(SP(0.2,10,10),blu,0,-0.79,0));armR.add(MK(CY(0.13,0.13,0.5,10),sil,0,-1.1,0));
  const legL=GRP(-0.26,0.9,0);g.add(legL);legL.add(MK(CY(0.18,0.18,0.88,10),sil,0,-0.44,0));legL.add(MK(SP(0.2,8,8),org,0,-0.92,0));legL.add(MK(CY(0.15,0.15,0.52,10),blu,0,-1.18,0));legL.add(MK(B(0.38,0.18,0.5),dk,0,-1.48,0.05));
  const legR=GRP(0.26,0.9,0);g.add(legR);legR.add(MK(CY(0.18,0.18,0.88,10),sil,0,-0.44,0));legR.add(MK(SP(0.2,8,8),org,0,-0.92,0));legR.add(MK(CY(0.15,0.15,0.52,10),blu,0,-1.18,0));legR.add(MK(B(0.38,0.18,0.5),dk,0,-1.48,0.05));
  const head=GRP(0,2.7,0);g.add(head);head.add(MK(SP(0.42,16,16),sil,0,0,0));
  head.add(MK(B(0.44,0.1,0.05),MAT(0x334499),0,0.14,0.4));head.add(MK(SP(0.08,8,8),glw,-0.14,-0.02,0.4));head.add(MK(SP(0.08,8,8),glw,0.14,-0.02,0.4));
  head.add(MK(CY(0.035,0.035,0.36,6),MAT(0x888888),-0.14,0.48,0));head.add(MK(SP(0.05,6,6),GMAT(0xff5522),-0.14,0.67,0));
  head.add(MK(CY(0.035,0.035,0.36,6),MAT(0x888888),0.14,0.48,0));head.add(MK(SP(0.05,6,6),GMAT(0xff5522),0.14,0.67,0));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:sil};return g;
}
function buildMagico(){
  const g=new THREE.Group();
  const prp=MAT(0x7722aa),sil=MAT(0xb6bece,{shin:90,spec:0x888888}),cyn=GMAT(0x55ddff),dkp=MAT(0x2a0044);
  g.add(MK(B(0.62,1.1,0.44),sil,0,1.5,0));g.add(MK(CY(0.24,1.38,2.4,16),prp,0,0.8,0));g.add(MK(B(0.14,0.14,0.06),cyn,0,1.7,0.23));
  const armL=GRP(-0.62,2.04,0);g.add(armL);armL.add(MK(CY(0.12,0.12,0.82,8),sil,0,-0.41,0));armL.add(MK(SP(0.16,8,8),prp,0,-0.86,0));
  const armR=GRP(0.62,2.04,0);g.add(armR);armR.add(MK(CY(0.12,0.12,0.82,8),sil,0,-0.41,0));armR.add(MK(SP(0.16,8,8),prp,0,-0.86,0));
  const legL=GRP(-0.18,0.9,0);g.add(legL);legL.add(MK(CY(0.13,0.13,0.9,8),sil,0,-0.45,0));legL.add(MK(B(0.26,0.14,0.42),dkp,0,-0.95,0.05));
  const legR=GRP(0.18,0.9,0);g.add(legR);legR.add(MK(CY(0.13,0.13,0.9,8),sil,0,-0.45,0));legR.add(MK(B(0.26,0.14,0.42),dkp,0,-0.95,0.05));
  const head=GRP(0,2.46,0);g.add(head);head.add(MK(SP(0.3,14,14),sil,0,-0.02,0));
  const hood=MK(SP(0.38,14,14),prp,0,0.04,0);hood.scale.set(1,1.12,0.9);head.add(hood);head.add(MK(CN(0.32,0.26,16),prp,0,0.32,0));
  head.add(MK(SP(0.09,8,8),cyn,-0.12,0.04,0.28));head.add(MK(SP(0.09,8,8),cyn,0.12,0.04,0.28));
  const orbit=GRP(0,-0.4,0);g.add(orbit);for(let r=0.5;r<1.8;r+=0.55){const ring=new THREE.Mesh(TO(r,0.03,8,20),GMAT(0xaa55ff,{transparent:true,opacity:0.6}));ring.rotation.x=Math.PI/2;orbit.add(ring);}
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:sil,orbit};return g;
}
function buildSimpleEnemy(color: number){
  const g=new THREE.Group();
  const bm=MAT(color,{emissive:0xff0000,emissiveIntensity:0,shin:40}),dk=MAT(0x111111),eym=GMAT(0xff4422);
  g.add(MK(B(0.9,1.05,0.55),bm,0,1.52,0));g.add(MK(B(0.78,0.36,0.5),dk,0,1.0,0));
  const head=GRP(0,2.35,0);g.add(head);head.add(MK(B(0.62,0.58,0.58),bm,0,0,0));head.add(MK(SP(0.1,8,8),eym,-0.15,0.04,0.3));head.add(MK(SP(0.1,8,8),eym,0.15,0.04,0.3));
  head.add(MK(CY(0.04,0.04,0.28,6),dk,0,0.38,0));head.add(MK(SP(0.06,6,6),eym,0,0.54,0));
  const armL=GRP(-0.66,2.0,0);g.add(armL);armL.add(MK(B(0.24,0.84,0.24),bm,0,-0.42,0));armL.add(MK(B(0.28,0.28,0.28),dk,0,-0.92,0));
  const armR=GRP(0.66,2.0,0);g.add(armR);armR.add(MK(B(0.24,0.84,0.24),bm,0,-0.42,0));armR.add(MK(B(0.28,0.28,0.28),dk,0,-0.92,0));
  const legL=GRP(-0.26,0.95,0);g.add(legL);legL.add(MK(B(0.3,0.9,0.3),dk,0,-0.45,0));legL.add(MK(B(0.36,0.18,0.5),MAT(0x222233),0,-0.95,0.07));
  const legR=GRP(0.26,0.95,0);g.add(legR);legR.add(MK(B(0.3,0.9,0.3),dk,0,-0.45,0));legR.add(MK(B(0.36,0.18,0.5),MAT(0x222233),0,-0.95,0.07));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:bm};return g;
}
function buildPlayerRobot(id: ClassId){
  const map: Record<string,(()=>THREE.Group)>={espinhoso:buildEspinhoso,senhorTempo:buildSenhorTempo,ostronauti:buildOstronauti,martelaca:buildMartelaca,lancaChamas:buildLancaChamas,cabecaDura:buildCabecaDura};
  return(map[id]||buildMagico)();
}

function buildDragon(){
  const g=new THREE.Group();const grn=MAT(0x2e9a3a,{shin:70}),drk=MAT(0x186022),red_=GMAT(0xff5522),eye=GMAT(0xffcc22);
  const segs=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(SP(0.9-i*0.08,10,10),i%2?drk:grn);s.position.set(Math.sin(i*0.7)*1.2,2.2+Math.sin(i*0.9)*0.5,-i*1.1);s.castShadow=true;g.add(s);segs.push(s);}
  const neck=GRP(0,3.0,1.2);g.add(neck);neck.add(MK(CY(0.5,0.7,1.4,8),grn,0,0,0,0.5,0,0));
  const head=GRP(0,3.7,2.2);g.add(head);head.add(MK(B(1.0,0.7,1.4),grn,0,0,0));head.add(MK(B(0.9,0.4,0.7),drk,0,-0.25,0.7));
  head.add(MK(CN(0.18,0.7,6),drk,-0.35,0.5,-0.2,0,0,-0.3));head.add(MK(CN(0.18,0.7,6),drk,0.35,0.5,-0.2,0,0,0.3));
  head.add(MK(SP(0.16,8,8),eye,-0.3,0.15,0.4));head.add(MK(SP(0.16,8,8),eye,0.3,0.15,0.4));
  head.add(MK(SP(0.3,8,8),red_,0,-0.2,0.95));
  const wingL=GRP(-0.7,3.0,-0.5);g.add(wingL);const wl=MK(B(0.1,2.6,3.4),GMAT(0xcc2200,{transparent:true,opacity:0.78}),-1.3,0,0);wl.castShadow=false;wingL.add(wl);
  const wingR=GRP(0.7,3.0,-0.5);g.add(wingR);const wr=MK(B(0.1,2.6,3.4),GMAT(0xcc2200,{transparent:true,opacity:0.78}),1.3,0,0);wr.castShadow=false;wingR.add(wr);
  for(const sx of[-0.6,0.6]){const lg=GRP(sx,1.4,0.4);g.add(lg);lg.add(MK(CY(0.28,0.34,1.4,8),drk,0,-0.6,0));lg.add(MK(B(0.5,0.2,0.7),drk,0,-1.3,0.1));}
  g.scale.set(1.5,1.5,1.5);g.userData={headY:6.2,wingsL:wingL,wingsR:wingR,fireOrb:head.children[head.children.length-1]};return g;
}
function buildLightningKing(){
  const g=new THREE.Group();const sil=MAT(0x9fb0d8,{shin:110,spec:0xaaaaaa}),blu=MAT(0x3366cc),cyn=GMAT(0x55ddff),spr=MAT(0xbbbbbb,{shin:120,spec:0xcccccc});
  g.add(MK(B(1.4,1.8,0.9),sil,0,3.0,0));const core=MK(SP(0.42,12,12),cyn,0,3.1,0.5);g.add(core);
  g.add(MK(B(1.7,0.5,1.0),blu,0,3.9,0));g.add(MK(SP(0.5,10,10),blu,-0.95,3.7,0));g.add(MK(SP(0.5,10,10),blu,0.95,3.7,0));
  const crown=GRP(0,4.9,0);g.add(crown);for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;crown.add(MK(CN(0.12,1.0,4),cyn,Math.cos(a)*0.5,0.4,Math.sin(a)*0.5,Math.cos(a)*0.4,0,-Math.sin(a)*0.4));}
  const head=GRP(0,4.35,0);g.add(head);head.add(MK(SP(0.5,12,12),sil,0,0,0));head.add(MK(SP(0.1,8,8),cyn,-0.18,0.05,0.4));head.add(MK(SP(0.1,8,8),cyn,0.18,0.05,0.4));
  const mkArm=(side: number)=>{const p=GRP(side*1.0,3.7,0);g.add(p);for(let i=0;i<7;i++){const rg=new THREE.Mesh(TO(0.3,0.07,6,12),spr);rg.rotation.x=Math.PI/2;rg.position.y=-i*0.26;p.add(rg);}p.add(MK(SP(0.4,10,10),blu,0,-2.0,0));return p;};
  const armL=mkArm(-1),armR=mkArm(1);
  for(const sx of[-0.4,0.4]){const lg=GRP(sx,1.9,0);g.add(lg);lg.add(MK(CY(0.32,0.32,1.8,8),sil,0,-0.9,0));lg.add(MK(B(0.6,0.25,0.8),blu,0,-1.85,0.1));}
  g.scale.set(1.5,1.5,1.5);g.userData={headY:7.6,core,crown,armL,armR};return g;
}
function buildIronTitan(){
  const g=new THREE.Group();const gry=MAT(0x8a8a96,{shin:50,spec:0x666666}),dk=MAT(0x3a3a44),org=GMAT(0xffaa22);
  g.add(MK(B(2.2,2.0,1.4),gry,0,3.2,0));g.add(MK(B(2.4,0.6,1.5),dk,0,4.1,0));
  g.add(MK(B(1.0,1.0,1.5),gry,-1.5,4.0,0));g.add(MK(B(1.0,1.0,1.5),gry,1.5,4.0,0));
  const core=MK(SP(0.5,12,12),org,0,3.3,0.7);g.add(core);
  const head=GRP(0,4.7,0);g.add(head);head.add(MK(B(0.9,0.8,0.9),gry,0,0,0));head.add(MK(B(0.7,0.18,0.1),org,0,0.05,0.45));
  const mkArm2=(side: number)=>{const p=GRP(side*1.6,4.0,0);g.add(p);p.add(MK(B(0.7,1.8,0.7),gry,0,-0.9,0));p.add(MK(B(1.0,0.9,1.0),dk,0,-2.0,0));p.add(MK(B(1.05,0.3,1.05),org,0,-2.45,0));return p;};
  const armL=mkArm2(-1),armR=mkArm2(1);
  for(const sx of[-0.7,0.7]){const lg=GRP(sx,2.0,0);g.add(lg);lg.add(MK(B(0.8,2.0,0.9),gry,0,-1.0,0));lg.add(MK(B(1.0,0.4,1.2),dk,0,-2.05,0.15));}
  g.scale.set(1.6,1.6,1.6);g.userData={headY:8.2,core,armL,armR};return g;
}
function buildTimeDevourer(){
  const g=new THREE.Group();const tl=MAT(0x4a6a7a,{shin:60}),prp=MAT(0x6a3a8a),glw=GMAT(0xaa66ff),gld=GMAT(0xffcc44);
  const body=GRP(0,3.4,0);g.add(body);
  body.add(MK(CY(1.4,1.4,0.4,20),tl,0,0,0,Math.PI/2,0,0));body.add(MK(CY(1.45,1.45,0.1,20),gld,0,0,0.22,Math.PI/2,0,0));
  const h1=MK(B(0.12,0.9,0.06),glw,0,0.4,0.3);body.add(h1);const h2=MK(B(0.1,1.2,0.05),gld,0,0.5,0.32);body.add(h2);
  body.add(MK(SP(0.35,10,10),glw,0,0,0.45));
  for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;const t=GRP(Math.cos(a)*1.0,-0.6,Math.sin(a)*1.0);body.add(t);for(let j=0;j<4;j++)t.add(MK(CY(0.18-j*0.03,0.15-j*0.03,0.6,6),prp,Math.sin(j)*0.2,-j*0.55,Math.cos(j)*0.2));}
  for(let i=0;i<3;i++){const a=(i/3)*Math.PI*2;body.add(MK(TO(0.4,0.12,6,10),gld,Math.cos(a)*2.0,Math.sin(a*1.5)*0.6,Math.sin(a)*2.0,Math.PI/2,0,0));}
  g.scale.set(1.6,1.6,1.6);g.userData={headY:7.0,clockHands:[h1,h2],hover:true,core:body.children[4]};return g;
}
function buildFinalBoss(){
  const g=new THREE.Group();const dk=MAT(0x16221c,{shin:80,spec:0x335544}),drk2=MAT(0x0e1814),tl=GMAT(0x44ffcc);
  g.add(MK(B(1.5,2.0,0.9),dk,0,3.2,0));const core=MK(SP(0.5,14,14),tl,0,3.3,0.5);g.add(core);
  g.add(MK(B(1.9,0.6,1.1),drk2,0,4.2,0));g.add(MK(SP(0.55,10,10),drk2,-1.05,4.0,0));g.add(MK(SP(0.55,10,10),drk2,1.05,4.0,0));
  const head=GRP(0,4.6,0);g.add(head);head.add(MK(SP(0.5,12,12),dk,0,0,0));head.add(MK(CN(0.5,0.8,8),drk2,0,0.5,0));head.add(MK(SP(0.12,8,8),tl,-0.2,0.05,0.4));head.add(MK(SP(0.12,8,8),tl,0.2,0.05,0.4));
  const mkWing=(side: number)=>{const p=GRP(side*0.8,3.9,-0.4);g.add(p);const w=MK(B(0.12,3.2,2.0),drk2,side*1.6,0,0);w.castShadow=false;p.add(w);const edge=MK(B(0.14,3.4,0.12),tl,side*2.6,0,0);edge.castShadow=false;p.add(edge);return p;};
  const wingL=mkWing(-1),wingR=mkWing(1);
  for(const sx of[-0.45,0.45]){const lg=GRP(sx,2.0,0);g.add(lg);lg.add(MK(CY(0.34,0.34,2.0,8),dk,0,-1.0,0));lg.add(MK(B(0.6,0.3,0.9),drk2,0,-2.05,0.1));}
  g.scale.set(1.6,1.6,1.6);g.userData={headY:8.0,core,wingsL:wingL,wingsR:wingR};return g;
}
const BOSSES=[
  {name:"Dragão Mecânico",   sub:"Fogo e Gelo!",       build:buildDragon,        hp:820, accent:0xff5522,accentHex:"#ff5522"},
  {name:"Rei dos Raios",     sub:"Tormenta Elétrica!", build:buildLightningKing, hp:1050,accent:0x44ddff,accentHex:"#44ddff"},
  {name:"Titã de Ferro",     sub:"Fortaleza Móvel!",   build:buildIronTitan,     hp:1350,accent:0xffaa22,accentHex:"#ffaa22"},
  {name:"Devorador do Tempo",sub:"Conexão Temporal!",  build:buildTimeDevourer,  hp:1650,accent:0xaa66ff,accentHex:"#aa66ff"},
  {name:"Boss Final",        sub:"O Desafio Final!",   build:buildFinalBoss,     hp:2100,accent:0x44ffcc,accentHex:"#44ffcc"},
];

function makeSkyTex(){const cv=document.createElement('canvas');cv.width=16;cv.height=256;const x=cv.getContext('2d')!;const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#1a6fc4');g.addColorStop(0.45,'#4aa8e8');g.addColorStop(0.75,'#9fd8f2');g.addColorStop(1,'#dff3fb');x.fillStyle=g;x.fillRect(0,0,16,256);const t=new THREE.CanvasTexture(cv);return t;}
function makeGroundTex(){const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d')!;x.fillStyle='#2f6e34';x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=40+Math.random()*90;x.fillStyle=`rgba(${22+Math.random()*30},${v+12},${18+Math.random()*28},0.5)`;x.fillRect(Math.random()*256,Math.random()*256,Math.floor(Math.random()*4)+1,Math.floor(Math.random()*4)+1);}for(let i=0;i<40;i++){x.fillStyle='rgba(120,220,120,0.10)';x.beginPath();x.arc(Math.random()*256,Math.random()*256,4+Math.random()*10,0,Math.PI*2);x.fill();}const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(22,22);t.colorSpace=THREE.SRGBColorSpace;return t;}
function makeTowerTex(){const cv=document.createElement('canvas');cv.width=64;cv.height=128;const x=cv.getContext('2d')!;const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#9fd0e8');g.addColorStop(1,'#5a8fb0');x.fillStyle=g;x.fillRect(0,0,64,128);for(let r=0;r<16;r++)for(let c=0;c<6;c++){x.fillStyle=Math.random()<0.5?'rgba(220,245,255,0.85)':'rgba(40,70,90,0.7)';x.fillRect(4+c*10,4+r*7.5,7,5.5);}x.fillStyle='rgba(40,170,70,0.4)';for(let i=0;i<22;i++)x.fillRect(Math.random()*64,Math.random()*128,3+Math.random()*8,3+Math.random()*16);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;}
function makeWaterTex(){const cv=document.createElement('canvas');cv.width=32;cv.height=64;const x=cv.getContext('2d')!;x.fillStyle='#bfe8ff';x.fillRect(0,0,32,64);for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${0.2+Math.random()*0.4})`;x.fillRect(Math.random()*32,Math.random()*64,1+Math.random()*2,4+Math.random()*10);}const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
function makeGlowSprite(color: string){const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d')!;const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,color);g.addColorStop(0.4,color.replace(')',',0.5)').replace('rgb','rgba'));g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(cv);}

type Quality='low'|'medium'|'high';
interface QConfig{pr:number;shadows:boolean;smSize:number;particles:number;enemies:number;aa:boolean;camLerp:number;}
const IS_MOBILE=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||window.screen.width<820;
function getQCfg(q: Quality): QConfig {
  if(q==='low')  return{pr:IS_MOBILE?1.0:1.0, shadows:false,smSize:512, particles:30, enemies:5,aa:false,camLerp:0.14};
  if(q==='high') return{pr:IS_MOBILE?1.25:1.5,shadows:true, smSize:1024,particles:160,enemies:8,aa:true, camLerp:0.10};
  return               {pr:IS_MOBILE?1.1:1.25, shadows:true, smSize:512, particles:80, enemies:7,aa:false,camLerp:0.12};
}

function Scene3D({clsId,inputRef,hudRef,overlayRef,sizeRef,quality}: {clsId: ClassId, inputRef: React.MutableRefObject<any>, hudRef: React.MutableRefObject<any>, overlayRef: React.MutableRefObject<HTMLCanvasElement|null>, sizeRef: React.MutableRefObject<{w:number,h:number}>, quality: Quality}){
  const mountRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const mount=mountRef.current!,W=mount.clientWidth,H=mount.clientHeight;
    sizeRef.current={w:W,h:H};
    const qCfg=getQCfg(quality);
    const renderer=new THREE.WebGLRenderer({antialias:qCfg.aa,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,qCfg.pr));renderer.setSize(W,H);
    renderer.shadowMap.enabled=qCfg.shadows;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
    mount.appendChild(renderer.domElement);renderer.domElement.style.display='block';
    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2(0xbfeef5,0.0078);
    const sky=new THREE.Mesh(new THREE.SphereGeometry(200,16,16),new THREE.MeshBasicMaterial({map:makeSkyTex(),side:THREE.BackSide,fog:false,depthWrite:false}));scene.add(sky);
    const sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:makeGlowSprite('rgb(255,250,220)'),color:0xfff4d8,transparent:true,opacity:0.9,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,toneMapped:false}));sunSprite.scale.set(60,60,1);sunSprite.position.set(60,80,-90);scene.add(sunSprite);
    const camera=new THREE.PerspectiveCamera(56,W/H,0.1,320);
    const hemi=new THREE.HemisphereLight(0xdcefff,0x35562a,1.05);scene.add(hemi);
    const sun=new THREE.DirectionalLight(0xfff2da,1.35);sun.position.set(30,46,22);sun.castShadow=qCfg.shadows;sun.shadow.mapSize.set(qCfg.smSize,qCfg.smSize);
    const sc=sun.shadow.camera as THREE.OrthographicCamera;sc.left=-32;sc.right=32;sc.top=32;sc.bottom=-32;sc.near=1;sc.far=120;sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.025;
    scene.add(sun,sun.target);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshLambertMaterial({map:makeGroundTex()}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
    const roadMat=new THREE.MeshLambertMaterial({color:0x20242e});
    const rH=new THREE.Mesh(new THREE.PlaneGeometry(160,10),roadMat);rH.rotation.x=-Math.PI/2;rH.position.y=0.01;rH.receiveShadow=true;scene.add(rH);
    const rV=new THREE.Mesh(new THREE.PlaneGeometry(10,160),roadMat);rV.rotation.x=-Math.PI/2;rV.position.y=0.01;rV.receiveShadow=true;scene.add(rV);
    const neon=GMAT(0x33ff99);
    for(let i=-70;i<=70;i+=9){const a=new THREE.Mesh(B(3.6,0.05,0.4),neon);a.position.set(i,0.045,0);scene.add(a);const b=new THREE.Mesh(B(0.4,0.05,3.6),neon);b.position.set(0,0.045,i);scene.add(b);}
    for(const z of[-5.2,5.2]){const l=new THREE.Mesh(B(160,0.05,0.16),GMAT(0x55ffbb));l.position.set(0,0.045,z);scene.add(l);}
    for(const x_ of[-5.2,5.2]){const l=new THREE.Mesh(B(0.16,0.05,160),GMAT(0x55ffbb));l.position.set(x_,0.045,0);scene.add(l);}
    for(let i=0;i<2;i++){const ringP=new THREE.Mesh(new THREE.RingGeometry(8+i*2.2,8.3+i*2.2,48),GMAT(0x33ffaa,{transparent:true,opacity:0.8,side:THREE.DoubleSide}));ringP.rotation.x=-Math.PI/2;ringP.position.y=0.05;scene.add(ringP);}
    const obstacles: {x:number,z:number,r:number}[]=[];
    const towerTex=makeTowerTex();const waterTexes: THREE.Texture[]=[];
    const makeTower=(x: number,z: number,h: number)=>{const tt=towerTex.clone();tt.needsUpdate=true;tt.repeat.set(2,Math.round(h/8));const m=new THREE.Mesh(B(6,h,6),new THREE.MeshPhongMaterial({map:tt,shininess:60,specular:new THREE.Color(0x335566),emissive:new THREE.Color(0x0a1a22),emissiveIntensity:0.4}));m.position.set(x,h/2,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
      for(let i=0;i<6;i++){const gr=new THREE.Mesh(SP(0.6+Math.random()*0.6,6,6),LMAT(0x2e8a36));gr.position.set(x+(Math.random()-0.5)*6,Math.random()*h,z+(Math.random()-0.5)*6);gr.castShadow=false;scene.add(gr);}
      const cap=new THREE.Mesh(SP(3.2,10,8),LMAT(0x2e7a30,{emissive:0x123e16,emissiveIntensity:0.5}));cap.scale.set(1,0.5,1);cap.position.set(x,h+0.5,z);cap.castShadow=qCfg.shadows;scene.add(cap);
      const wt=makeWaterTex();const wf=new THREE.Mesh(new THREE.PlaneGeometry(2.2,h*0.8),new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0.6,depthWrite:false}));wf.position.set(x+3.05,h*0.42,z);wf.rotation.y=Math.PI/2;scene.add(wf);waterTexes.push(wt);
      obstacles.push({x,z,r:4.2});};
    makeTower(-26,-26,30);makeTower(26,-26,26);makeTower(-26,26,24);makeTower(26,26,28);
    const bCols=[0x3a5262,0x4a4a6a,0x3a6252,0x524a3a,0x3a4a72];
    for(const bx of[-46,-40,40,46])for(const bz of[-46,-40,40,46]){if(Math.random()<0.7){const w=5+Math.random()*4,d=5+Math.random()*4,h=7+Math.random()*16;const bx2=bx+(Math.random()*4-2),bz2=bz+(Math.random()*4-2);const m=new THREE.Mesh(B(w,h,d),LMAT(bCols[Math.floor(Math.random()*5)]));m.position.set(bx2,h/2,bz2);m.castShadow=qCfg.shadows;m.receiveShadow=true;scene.add(m);for(let i=0;i<3;i++){const gr=new THREE.Mesh(SP(0.5+Math.random()*0.4,6,6),LMAT(0x2e8a36));gr.position.set(bx2+(Math.random()-0.5)*w,Math.random()*h,bz2+(Math.random()-0.5)*d);gr.castShadow=false;scene.add(gr);}obstacles.push({x:bx2,z:bz2,r:Math.max(w,d)/2});}}
    const canopies: THREE.Mesh[]=[];
    const makeSuperTree=(x: number,z: number)=>{const tree=new THREE.Group();const trunk=new THREE.Mesh(CY(0.5,0.95,18,8),LMAT(0x241509));trunk.position.y=9;trunk.castShadow=true;tree.add(trunk);
      const disc=new THREE.Mesh(CY(7.5,5.5,1.1,14),LMAT(0x2e6a1e,{emissive:0x123e14,emissiveIntensity:0.5}));disc.position.y=18;disc.castShadow=true;tree.add(disc);
      for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;const cl=new THREE.Mesh(SP(1.5,8,8),LMAT(0x39a322,{emissive:0x176b1a,emissiveIntensity:0.6}));cl.position.set(Math.cos(a)*5.5,18+Math.sin(a*2)*0.8,Math.sin(a)*5.5);cl.castShadow=true;tree.add(cl);}
      const glowDisc=new THREE.Mesh(CY(7.7,5.7,0.2,14),GMAT(0x44ff88,{transparent:true,opacity:0.25,side:THREE.DoubleSide}));glowDisc.position.y=17.4;tree.add(glowDisc);
      for(let i=0;i<10;i++){const a=(i/10)*Math.PI*2,r=4+Math.random()*2,len=2.5+Math.random()*4;const vine=new THREE.Mesh(CY(0.05,0.03,len,4),LMAT(0x2a7a16));vine.castShadow=false;vine.position.set(Math.cos(a)*r,18-len/2,Math.sin(a)*r);tree.add(vine);}
      tree.position.set(x,0,z);scene.add(tree);obstacles.push({x,z,r:2.2});canopies.push(disc as THREE.Mesh);};
    for(const p of[[-44,10],[44,-10],[-10,44],[10,-44],[-40,-40],[40,40],[0,54],[0,-54]])makeSuperTree(p[0],p[1]);
    const makeCrystals=(x: number,z: number,c: number)=>{const cm=GMAT(c,{transparent:true,opacity:0.92});const grp=new THREE.Group();for(let i=0;i<5;i++){const h=1+Math.random()*2.4,r_=0.16+Math.random()*0.2;const cr=new THREE.Mesh(CN(r_,h,6),cm);cr.position.set((Math.random()-0.5)*2,h/2,(Math.random()-0.5)*2);cr.rotation.z=(Math.random()-0.5)*0.35;grp.add(cr);}grp.position.set(x,0,z);scene.add(grp);obstacles.push({x,z,r:1.1});};
    for(const p of[[-14,28],[14,-28],[28,14],[-28,-14]])makeCrystals(p[0],p[1],0x55ddff);
    for(const p of[[-44,42],[-52,50]])makeCrystals(p[0],p[1],0x5577ff);
    for(const p of[[44,44],[52,32]])makeCrystals(p[0],p[1],0xff5533);
    for(const p of[[44,-44],[52,-32]])makeCrystals(p[0],p[1],0x33ddff);
    for(const p of[[-44,-44],[-52,-32]])makeCrystals(p[0],p[1],0x88ee44);
    for(let i=0;i<14;i++){const x_=Math.random()*120-60,z_=Math.random()*120-60;if(Math.abs(x_)<7||Math.abs(z_)<7||Math.hypot(x_,z_)<12)continue;const tree=new THREE.Group();const trk=new THREE.Mesh(CY(0.28,0.4,2.6,6),LMAT(0x5a3a1e));trk.position.y=1.3;trk.castShadow=true;tree.add(trk);const lf=new THREE.Mesh(SP(1.6,8,8),LMAT(0x39992e,{emissive:0x123e14,emissiveIntensity:0.3}));lf.position.y=3.3;lf.castShadow=true;tree.add(lf);tree.position.set(x_,0,z_);scene.add(tree);obstacles.push({x:x_,z:z_,r:0.7});}
    const N=qCfg.particles,pgeo=new THREE.BufferGeometry(),pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=Math.random()*120-60;pos[i*3+1]=1+Math.random()*16;pos[i*3+2]=Math.random()*120-60;}pgeo.setAttribute('position',new THREE.BufferAttribute(pos,3));const particles=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0x99ffcc,size:0.22,transparent:true,opacity:0.6,depthWrite:false,sizeAttenuation:true,toneMapped:false}));scene.add(particles);

    const player=buildPlayerRobot(clsId);player.position.set(0,0,14);player.rotation.y=Math.PI;scene.add(player);
    const eCols=[0xaa5533,0x6644aa,0xaa4422,0x44aa66,0x8866aa,0xcc4422,0x4488cc];
    const enemies: any[]=[];
    const spawnEnemy=()=>{const col=eCols[Math.floor(Math.random()*eCols.length)];const eg=buildSimpleEnemy(col);eg.scale.set(0.92,0.92,0.92);let ex,ez;do{ex=Math.random()*110-55;ez=Math.random()*110-55;}while(Math.hypot(ex-player.position.x,ez-player.position.z)<16);eg.position.set(ex,0,ez);eg.rotation.y=Math.random()*6.28;scene.add(eg);enemies.push({g:eg,hp:65,maxHp:65,alive:true,lastAtk:0,flash:0,wt:0,wa:0,animT:0,bodyMat:eg.userData.bodyMat,parts:eg.userData.parts,lunge:0,exp:24,zen:18,respawnAt:0});};
    for(let i=0;i<qCfg.enemies;i++)spawnEnemy();
    let boss: any=null;const bProj: any[]=[];let teleT=-1,teleX=0,teleZ=0;
    const arenaRing=new THREE.Mesh(new THREE.RingGeometry(14.4,15.2,64),GMAT(0xffcc33,{transparent:true,opacity:0.55,side:THREE.DoubleSide}));arenaRing.rotation.x=-Math.PI/2;arenaRing.position.y=0.06;arenaRing.visible=false;scene.add(arenaRing);
    const bossTele=new THREE.Mesh(new THREE.RingGeometry(2.6,3.2,32),GMAT(0xff3322,{transparent:true,opacity:0,side:THREE.DoubleSide}));bossTele.rotation.x=-Math.PI/2;bossTele.position.y=0.07;bossTele.visible=false;scene.add(bossTele);
    function summonBoss(){if(boss&&boss.active)return;const idx=Math.min(G.bossIdx,BOSSES.length-1),def=BOSSES[idx],bg=def.build();bg.position.set(0,0,-8);scene.add(bg);for(const e of enemies){e.alive=false;e.g.visible=false;e.respawnAt=Infinity;}player.position.set(0,0,9);player.rotation.y=Math.PI;arenaRing.visible=true;const hp=def.hp+G.level*45;boss={active:true,idx,g:bg,hp,maxHp:hp,phase:1,flash:0,atkTimer:2.4,lastMelee:0,headY:def.headY,accent:def.accent,accentHex:def.accentHex,ud:bg.userData};addF(0,def.headY+1.5,-8,def.name,def.accentHex,true);}
    function spawnBProj(b: any){const m=new THREE.Mesh(SP(0.42,8,8),GMAT(b.accent));m.position.set(b.g.position.x,b.headY*0.6,b.g.position.z);const dxp=player.position.x-b.g.position.x,dzp=player.position.z-b.g.position.z,dir=Math.atan2(dxp,dzp)+(Math.random()-0.5)*0.45,sp=11;scene.add(m);bProj.push({mesh:m,vx:Math.sin(dir)*sp,vz:Math.cos(dir)*sp,t:3});}
    function hitBoss(dmg: number){if(!boss||!boss.active)return;const crit=Math.random()<0.15;if(crit)dmg=Math.round(dmg*1.8);boss.hp-=dmg;boss.flash=1;addF(boss.g.position.x,boss.headY,boss.g.position.z,String(dmg),crit?'#ffcc33':'#ffffff',crit);if(boss.phase===1&&boss.hp<=boss.maxHp*0.5){boss.phase=2;addF(boss.g.position.x,boss.headY+1,boss.g.position.z,'FASE 2!',boss.accentHex,true);}if(boss.hp<=0)defeatBoss();}
    function defeatBoss(){if(!boss)return;addF(boss.g.position.x,boss.headY,boss.g.position.z,'CHEFÃO DERROTADO!','#ffcc33',true);G.exp+=400+boss.idx*220;G.zen+=300+boss.idx*160;for(let k=0;k<2;k++){const it=rollLoot(G.level+5);if(G.inventory.length<24)G.inventory.push(it);}let need=expNeed(G.level);while(G.exp>=need){G.exp-=need;G.level++;G.maxHp+=18;G.maxMp+=8;G.atk+=5;G.hp=G.maxHp;G.mp=G.maxMp;need=expNeed(G.level);}scene.remove(boss.g);arenaRing.visible=false;bossTele.visible=false;teleT=-1;for(const p of bProj)scene.remove(p.mesh);bProj.length=0;G.bossIdx=Math.min(G.bossIdx+1,BOSSES.length-1);for(const e of enemies)e.respawnAt=clock.elapsedTime+1;boss=null;}
    const lootDrops: any[]=[];
    const spawnLoot=(x: number,z: number,lvl: number)=>{if(Math.random()>0.4)return;const item=rollLoot(lvl);const col=item.rarityColor;const mesh=new THREE.Mesh(SP(0.3,10,10),GMAT(col));mesh.position.set(x,0.6,z);const ring2=new THREE.Mesh(new THREE.RingGeometry(0.34,0.4,18),GMAT(col,{transparent:true,opacity:0.5,side:THREE.DoubleSide}));ring2.rotation.x=-Math.PI/2;ring2.position.y=-0.5;mesh.add(ring2);scene.add(mesh);lootDrops.push({id:Math.random().toString(36).slice(2),x,z,item,mesh,bobT:Math.random()*6.28});if(lootDrops.length>14){const old=lootDrops.shift();scene.remove(old.mesh);}};
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.8,1.1,28),GMAT(0x66ccff,{transparent:true,opacity:0.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);let ringT=-1;
    const beam=new THREE.Mesh(CY(0.07,0.07,1,6),GMAT(0x7fd7ff,{transparent:true,opacity:0.9}));beam.visible=false;scene.add(beam);let beamT=-1;

    const G: any={hp:100,maxHp:100,mp:60,maxMp:60,level:1,exp:0,zen:0,atk:16,def:5,kills:0,items:0,zoneId:'centro',missionIdx:0,visitedZones:new Set(['centro']),inventory:[],equipped:{arma:null,armadura:null},dead:0,bossIdx:0};
    const floaters: any[]=[];const cds={basic:0,s1:0,s2:0};
    let yaw=0,pitch=0.3,vy=0,grounded=true,animT=0,frameN=0;
    const clock=new THREE.Clock(),tmp=new THREE.Vector3(),camDesired=new THREE.Vector3(),camLook=new THREE.Vector3();
    const lerpA=(a: number,b: number,t: number)=>{let d=((b-a+Math.PI)%(Math.PI*2))-Math.PI;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;};
    const addF=(wx: number,wy: number,wz: number,txt: string,col: string,crit: boolean)=>{floaters.push({wx,wy,wz,born:clock.elapsedTime,text:txt,color:col,crit});if(floaters.length>28)floaters.shift();};
    const pFwd=()=>({x:Math.sin(player.rotation.y),z:Math.cos(player.rotation.y)});
    const curMission=()=>MISSION_LIST[G.missionIdx%MISSION_LIST.length];
    const checkMission=()=>{const m=curMission();let done=false;if(m.type==='kill'&&G.kills>=m.target)done=true;if(m.type==='item'&&G.items>=m.target)done=true;if(m.type==='zone'&&G.visitedZones.has(m.target))done=true;if(m.type==='zen'&&G.zen>=m.target)done=true;if(done){G.exp+=m.rew.exp;G.zen+=m.rew.zen;addF(player.position.x,3.5,player.position.z,'MISSÃO! +'+m.rew.zen+' Zen','#ffcc33',true);G.missionIdx++;G.kills=0;G.items=0;}};
    function hitEnemy(e: any,dmg: number){const crit=Math.random()<0.15;if(crit)dmg=Math.round(dmg*1.8);e.hp-=dmg;e.flash=1;addF(e.g.position.x,2.9,e.g.position.z,String(dmg),crit?'#ffcc33':'#ffffff',crit);if(e.hp<=0){e.alive=false;e.g.visible=false;e.respawnAt=clock.elapsedTime+3+Math.random()*2;G.exp+=e.exp;G.zen+=e.zen;G.kills++;addF(e.g.position.x,3.1,e.g.position.z,'+'+e.exp+' XP','#33ff99',false);spawnLoot(e.g.position.x,e.g.position.z,G.level);let need=expNeed(G.level);while(G.exp>=need){G.exp-=need;G.level++;G.maxHp+=18;G.maxMp+=8;G.atk+=5;G.hp=G.maxHp;G.mp=G.maxMp;need=expNeed(G.level);addF(player.position.x,3.2,player.position.z,'LEVEL UP!','#ffcc33',true);}checkMission();}}
    function doBasic(){if(cds.basic>0)return;cds.basic=0.45;const f=pFwd();for(const e of enemies){if(!e.alive)continue;const dx=e.g.position.x-player.position.x,dz=e.g.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<3.1){const dot=(dx/d)*f.x+(dz/d)*f.z;if(dot>0.15||d<1.6){const at=G.atk+(G.equipped.arma?.atk||0);hitEnemy(e,Math.round(at*(0.88+Math.random()*0.3)));}}}if(boss&&boss.active){const dx=boss.g.position.x-player.position.x,dz=boss.g.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<5){const at=G.atk+(G.equipped.arma?.atk||0);hitBoss(Math.round(at*(0.88+Math.random()*0.3)));}}}
    function doSkill1(){if(cds.s1>0)return;if(G.mp<12){addF(player.position.x,2.6,player.position.z,'MP!','#5599ff',false);return;}cds.s1=1.5;G.mp-=12;const f=pFwd();let best: any=null,bestD=17;for(const e of enemies){if(!e.alive)continue;const dx=e.g.position.x-player.position.x,dz=e.g.position.z-player.position.z,d=Math.hypot(dx,dz),dot=d>0?(dx/d)*f.x+(dz/d)*f.z:1;if(dot>0.15&&d<bestD){best=e;bestD=d;}}if(best){beam.visible=true;beamT=clock.elapsedTime;beam.position.set((player.position.x+best.g.position.x)/2,1.6,(player.position.z+best.g.position.z)/2);const ln=Math.hypot(best.g.position.x-player.position.x,best.g.position.z-player.position.z);beam.scale.set(1,ln,1);beam.lookAt(best.g.position.x,1.6,best.g.position.z);beam.rotateX(Math.PI/2);const at=G.atk+(G.equipped.arma?.atk||0);hitEnemy(best,Math.round(at*2.4*(0.9+Math.random()*0.25)));}if(boss&&boss.active){const dx=boss.g.position.x-player.position.x,dz=boss.g.position.z-player.position.z,d=Math.hypot(dx,dz),f2=pFwd(),dot=d>0?(dx/d)*f2.x+(dz/d)*f2.z:1;if(dot>0&&d<18){beam.visible=true;beamT=clock.elapsedTime;beam.position.set((player.position.x+boss.g.position.x)/2,1.6,(player.position.z+boss.g.position.z)/2);beam.scale.set(1,d,1);beam.lookAt(boss.g.position.x,1.6,boss.g.position.z);beam.rotateX(Math.PI/2);const at=G.atk+(G.equipped.arma?.atk||0);hitBoss(Math.round(at*2.4*(0.9+Math.random()*0.25)));}}}
    function doSkill2(){if(cds.s2>0)return;if(G.mp<24){addF(player.position.x,2.6,player.position.z,'MP!','#5599ff',false);return;}cds.s2=4.2;G.mp-=24;ring.position.set(player.position.x,0.1,player.position.z);ring.visible=true;ringT=clock.elapsedTime;const at=G.atk+(G.equipped.arma?.atk||0);for(const e of enemies){if(!e.alive)continue;const d=Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z);if(d<7)hitEnemy(e,Math.round(at*1.75*(0.88+Math.random()*0.25)));}if(boss&&boss.active){const d=Math.hypot(boss.g.position.x-player.position.x,boss.g.position.z-player.position.z);if(d<7)hitBoss(Math.round(at*1.75*(0.88+Math.random()*0.25)));}}

    const octx=overlayRef.current!.getContext('2d')!;
    const dpr=Math.min(window.devicePixelRatio,2);
    const sizeOverlay=()=>{const o=overlayRef.current!;o.width=sizeRef.current.w*dpr;o.height=sizeRef.current.h*dpr;o.style.width=sizeRef.current.w+'px';o.style.height=sizeRef.current.h+'px';octx.setTransform(dpr,0,0,dpr,0,0);};
    sizeOverlay();
    function drawOverlay(now: number){
      const Wp=sizeRef.current.w,Hp=sizeRef.current.h;octx.clearRect(0,0,Wp,Hp);
      for(const e of enemies){if(!e.alive)continue;tmp.set(e.g.position.x,3.4,e.g.position.z).project(camera);if(tmp.z>1)continue;const dpx=Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z);if(dpx>44)continue;const sx=(tmp.x*.5+.5)*Wp,sy=(-tmp.y*.5+.5)*Hp,bw=44,pct=Math.max(0,e.hp/e.maxHp);octx.fillStyle='rgba(0,0,0,0.55)';octx.fillRect(sx-bw/2-1,sy-4,bw+2,7);octx.fillStyle='#ff4444';octx.fillRect(sx-bw/2,sy-3,bw*pct,5);}
      octx.textAlign='center';octx.textBaseline='middle';
      for(const f of floaters){const age=now-f.born;if(age>0.95)continue;tmp.set(f.wx,f.wy,f.wz).project(camera);if(tmp.z>1)continue;const sx=(tmp.x*.5+.5)*Wp,sy=(-tmp.y*.5+.5)*Hp-age*48,op=1-age/0.95;octx.globalAlpha=op;octx.font=(f.crit?'900 24px':'900 16px')+" 'Segoe UI',sans-serif";octx.fillStyle='rgba(0,0,0,0.8)';octx.fillText((f.crit?'✦':'')+f.text,sx+1,sy+1);octx.fillStyle=f.color;octx.fillText((f.crit?'✦':'')+f.text,sx,sy);}
      octx.globalAlpha=1;
      const ms=92,mx=Wp-ms-8,my=84,sc2=ms/160;
      const w2=(x: number)=>mx+(x/160+0.5)*ms,h2=(z: number)=>my+(z/160+0.5)*ms;
      octx.fillStyle='rgba(8,16,12,0.82)';octx.fillRect(mx,my,ms,ms);
      octx.fillStyle='rgba(26,26,58,0.5)';octx.fillRect(mx,my,ms/2,ms/2);
      octx.fillStyle='rgba(10,30,46,0.5)';octx.fillRect(mx+ms/2,my,ms/2,ms/2);
      octx.fillStyle='rgba(48,18,10,0.5)';octx.fillRect(mx+ms/2,my+ms/2,ms/2,ms/2);
      octx.fillStyle='rgba(16,46,12,0.5)';octx.fillRect(mx,my+ms/2,ms/2,ms/2);
      octx.fillStyle='#333';octx.fillRect(mx,my+ms/2-2,ms,4);octx.fillRect(mx+ms/2-2,my,4,ms);
      for(const l of lootDrops){octx.fillStyle='#'+l.item.rarityColor.toString(16).padStart(6,'0');octx.beginPath();octx.arc(w2(l.x),h2(l.z),2,0,6.28);octx.fill();}
      octx.fillStyle='#ff4444';for(const e of enemies){if(!e.alive)continue;octx.beginPath();octx.arc(w2(e.g.position.x),h2(e.g.position.z),2.2,0,6.28);octx.fill();}
      octx.fillStyle='#fff';octx.beginPath();octx.arc(w2(player.position.x),h2(player.position.z),3.5,0,6.28);octx.fill();octx.strokeStyle='#22ff88';octx.lineWidth=1.5;octx.stroke();
      octx.strokeStyle='rgba(34,255,136,0.5)';octx.lineWidth=1;octx.strokeRect(mx,my,ms,ms);
      if(boss&&boss.active){const def=BOSSES[boss.idx],bw=Math.min(Wp-30,440),bx=(Wp-bw)/2,by=126,bh=16,pct=Math.max(0,boss.hp/boss.maxHp);
        octx.textAlign='center';octx.textBaseline='middle';octx.font="900 13px 'Segoe UI',sans-serif";
        octx.fillStyle='rgba(0,0,0,0.75)';octx.fillText(def.name+' · '+def.sub,Wp/2+1,by-11+1);octx.fillStyle=def.accentHex;octx.fillText(def.name+' · '+def.sub,Wp/2,by-11);
        octx.fillStyle='rgba(0,0,0,0.7)';octx.fillRect(bx-2,by-2,bw+4,bh+4);octx.fillStyle='#220000';octx.fillRect(bx,by,bw,bh);
        const grad=octx.createLinearGradient(bx,0,bx+bw,0);grad.addColorStop(0,'#ff2200');grad.addColorStop(1,def.accentHex);octx.fillStyle=grad;octx.fillRect(bx,by,bw*pct,bh);
        octx.strokeStyle='#ffffff';octx.lineWidth=1.5;octx.beginPath();octx.moveTo(bx+bw*0.5,by);octx.lineTo(bx+bw*0.5,by+bh);octx.stroke();
        octx.strokeStyle=def.accentHex;octx.lineWidth=1;octx.strokeRect(bx-2,by-2,bw+4,bh+4);
        octx.fillStyle='#fff';octx.font="700 10px 'Segoe UI',sans-serif";octx.textAlign='right';octx.fillText('FASE '+boss.phase+' · '+Math.max(0,Math.ceil(boss.hp))+'/'+boss.maxHp,bx+bw,by+bh+9);}
    }

    let raf: number;
    const loop=()=>{
      raf=requestAnimationFrame(loop);frameN++;
      const dt=Math.min(clock.getDelta(),0.05),now=clock.elapsedTime,inp=inputRef.current,keys=inp.keys;
      if(inp.equipItem){const it=G.inventory.find((x: any)=>x.uid===inp.equipItem);if(it){const old=G.equipped[it.slot];G.equipped[it.slot]=it;G.inventory=G.inventory.filter((x: any)=>x.uid!==it.uid);if(old)G.inventory.push(old);addF(player.position.x,3,player.position.z,'Equipado!','#33ff99',false);}inp.equipItem=null;}
      if(inp.sellItem){const it=G.inventory.find((x: any)=>x.uid===inp.sellItem);if(it){const val=Math.floor((it.atk+it.def)*6*(1+(it.plus||0)));G.zen+=val;G.inventory=G.inventory.filter((x: any)=>x.uid!==it.uid);addF(player.position.x,2.8,player.position.z,'+'+val+' Zen','#ffcc33',false);}inp.sellItem=null;}
      if(inp.summonBoss){inp.summonBoss=false;summonBoss();}
      if(inp.attack||keys['j']){inp.attack=false;doBasic();}
      if(inp.skill1||keys['k']){inp.skill1=false;doSkill1();}
      if(inp.skill2||keys['l']){inp.skill2=false;doSkill2();}
      cds.basic=Math.max(0,cds.basic-dt);cds.s1=Math.max(0,cds.s1-dt);cds.s2=Math.max(0,cds.s2-dt);
      G.mp=Math.min(G.maxMp,G.mp+G.maxMp*0.07*dt);G.hp=Math.min(G.maxHp,G.hp+G.maxHp*0.012*dt);
      let mx2=inp.mx,my2=inp.my;if(keys['w'])my2=-1;if(keys['s'])my2=1;if(keys['a'])mx2=-1;if(keys['d'])mx2=1;
      if(keys['arrowleft'])yaw+=1.6*dt;if(keys['arrowright'])yaw-=1.6*dt;if(keys['arrowup'])pitch+=1.1*dt;if(keys['arrowdown'])pitch-=1.1*dt;
      yaw-=inp.lookDX*0.005;pitch-=inp.lookDY*0.005;inp.lookDX=0;inp.lookDY=0;pitch=Math.max(0.06,Math.min(0.92,pitch));
      const up=-my2,ri=mx2,fwd={x:-Math.sin(yaw),z:-Math.cos(yaw)},rgt={x:Math.cos(yaw),z:-Math.sin(yaw)};
      let dx=fwd.x*up+rgt.x*ri,dz=fwd.z*up+rgt.z*ri;const len=Math.hypot(dx,dz),moving=len>0.06;
      if(moving){dx/=len;dz/=len;const spd=keys['shift']?10:6.4;player.position.x+=dx*spd*dt;player.position.z+=dz*spd*dt;player.rotation.y=lerpA(player.rotation.y,Math.atan2(dx,dz),0.18);}
      if(inp.jump&&grounded){vy=8.4;grounded=false;inp.jump=false;}
      vy-=22*dt;player.position.y+=vy*dt;if(player.position.y<0){player.position.y=0;vy=0;grounded=true;}
      player.position.x=Math.max(-70,Math.min(70,player.position.x));player.position.z=Math.max(-70,Math.min(70,player.position.z));
      for(const o of obstacles){const ox=player.position.x-o.x,oz=player.position.z-o.z,d=Math.hypot(ox,oz),min=o.r+0.72;if(d<min&&d>0.001){player.position.x+=ox/d*(min-d);player.position.z+=oz/d*(min-d);}}
      const cz=getZoneAt(player.position.x,player.position.z);
      if(cz.id!==G.zoneId){G.zoneId=cz.id;G.visitedZones.add(cz.id);addF(player.position.x,3.4,player.position.z,cz.name,cz.color,false);(scene.fog as THREE.FogExp2).color.setHex(cz.fog);hemi.color.setHex(cz.amb);checkMission();}
      animT+=dt*(moving?1:0);const sw=Math.sin(animT*11)*(moving?0.6:0),pp=player.userData.parts;
      if(pp){pp.legL.rotation.x=sw;pp.legR.rotation.x=-sw;pp.armL.rotation.x=-sw*0.8;pp.armR.rotation.x=THREE.MathUtils.lerp(pp.armR.rotation.x,sw*0.8,0.25);}
      if(player.userData.fire){const f=player.userData.fire;f.scale.y=1+Math.sin(now*9)*0.18;f.scale.x=1+Math.cos(now*7)*0.08;}
      if(player.userData.orbit)player.userData.orbit.rotation.y+=dt*1.5;
      for(const e of enemies){
        if(!e.alive){if(now>=e.respawnAt){e.hp=e.maxHp;e.alive=true;e.g.visible=true;let ex2,ez2;do{ex2=Math.random()*110-55;ez2=Math.random()*110-55;}while(Math.hypot(ex2-player.position.x,ez2-player.position.z)<18);e.g.position.set(ex2,0,ez2);}continue;}
        if(e.flash>0){e.flash=Math.max(0,e.flash-dt*4);e.bodyMat.emissiveIntensity=e.flash*0.9;}
        const dxp=player.position.x-e.g.position.x,dzp=player.position.z-e.g.position.z,dp=Math.hypot(dxp,dzp);let em=false;
        if(dp<22){if(dp>2.4){const s2=3.6*dt;e.g.position.x+=dxp/dp*s2;e.g.position.z+=dzp/dp*s2;e.g.rotation.y=lerpA(e.g.rotation.y,Math.atan2(dxp,dzp),0.2);em=true;}else{if(now-e.lastAtk>1.3){e.lastAtk=now;e.lunge=1;const df=G.def+(G.equipped.armadura?.def||0);const dmg=Math.max(1,Math.round(5-df*0.4+e.maxHp*0.06));G.hp-=dmg;addF(player.position.x,2.4,player.position.z,String(dmg),'#ff5555',false);}}}else{e.wt-=dt;if(e.wt<=0){e.wa=Math.random()*6.28;e.wt=1+Math.random()*2;}e.g.position.x+=Math.cos(e.wa)*1.4*dt;e.g.position.z+=Math.sin(e.wa)*1.4*dt;em=true;}
        e.g.position.x=Math.max(-70,Math.min(70,e.g.position.x));e.g.position.z=Math.max(-70,Math.min(70,e.g.position.z));
        e.animT+=dt*(em?1:0);const esw=Math.sin(e.animT*10)*0.5;if(e.parts){e.parts.legL.rotation.x=esw;e.parts.legR.rotation.x=-esw;e.lunge=Math.max(0,e.lunge-dt*3);e.parts.armR.rotation.x=-e.lunge*1.6;}
      }
      if(boss&&boss.active){const b=boss,ud=b.ud||{};if(b.flash>0){b.flash=Math.max(0,b.flash-dt*4);}
        const dxp=player.position.x-b.g.position.x,dzp=player.position.z-b.g.position.z,dp=Math.hypot(dxp,dzp)||1;
        b.g.rotation.y=lerpA(b.g.rotation.y,Math.atan2(dxp,dzp),0.05);
        const bspd=(b.phase===2?3.4:2.3);if(dp>4.5){b.g.position.x+=dxp/dp*bspd*dt;b.g.position.z+=dzp/dp*bspd*dt;}
        const ar=Math.hypot(b.g.position.x,b.g.position.z);if(ar>14){b.g.position.x*=14/ar;b.g.position.z*=14/ar;}
        if(ud.wingsL){ud.wingsL.rotation.z=0.5+Math.sin(now*4)*0.45;ud.wingsR.rotation.z=-0.5-Math.sin(now*4)*0.45;}
        if(ud.hover)b.g.position.y=0.4+Math.sin(now*1.5)*0.4;
        if(ud.clockHands){ud.clockHands[0].rotation.z-=dt*1.4;ud.clockHands[1].rotation.z-=dt*0.5;}
        if(ud.crown)ud.crown.rotation.y+=dt*1.0;
        if(ud.core)ud.core.scale.setScalar(1+Math.sin(now*6)*0.14);
        if(dp<4.5&&now-b.lastMelee>1.4){b.lastMelee=now;const df=G.def+(G.equipped.armadura?.def||0);const dmg=Math.max(3,Math.round(14+b.idx*4-df*0.4));G.hp-=dmg;addF(player.position.x,2.4,player.position.z,String(dmg),'#ff5555',false);}
        b.atkTimer-=dt;if(b.atkTimer<=0){b.atkTimer=(b.phase===2?1.7:2.7);if(Math.random()<0.5){teleX=player.position.x;teleZ=player.position.z;teleT=now;bossTele.position.set(teleX,0.07,teleZ);bossTele.visible=true;}else{const shots=b.phase===2?3:1;for(let s=0;s<shots;s++)spawnBProj(b);}}}
      if(teleT>=0){const t=(now-teleT)/0.8;(bossTele.material as THREE.MeshBasicMaterial).opacity=0.75*(0.4+0.6*Math.sin(t*Math.PI*4)*(t<0.9?1:0));if(t>=1){bossTele.visible=false;teleT=-1;const pd=Math.hypot(player.position.x-teleX,player.position.z-teleZ);if(pd<3.4){const df=G.def+(G.equipped.armadura?.def||0),bi=boss?boss.idx:0,dmg=Math.max(6,Math.round(28+bi*6-df*0.5));G.hp-=dmg;addF(player.position.x,2.6,player.position.z,String(dmg),'#ff3322',true);}ring.position.set(teleX,0.1,teleZ);ring.visible=true;ringT=now;}}
      for(let i=bProj.length-1;i>=0;i--){const p=bProj[i];p.mesh.position.x+=p.vx*dt;p.mesh.position.z+=p.vz*dt;p.t-=dt;const pdd=Math.hypot(player.position.x-p.mesh.position.x,player.position.z-p.mesh.position.z);if(pdd<1.5){const df=G.def+(G.equipped.armadura?.def||0),bi=boss?boss.idx:0,dmg=Math.max(3,Math.round(15+bi*4-df*0.4));G.hp-=dmg;addF(player.position.x,2.5,player.position.z,String(dmg),'#ff6622',false);scene.remove(p.mesh);bProj.splice(i,1);}else if(p.t<=0||Math.abs(p.mesh.position.x)>72||Math.abs(p.mesh.position.z)>72){scene.remove(p.mesh);bProj.splice(i,1);}}
      for(let i=lootDrops.length-1;i>=0;i--){const ld=lootDrops[i];ld.bobT+=dt*2;ld.mesh.position.y=0.55+Math.sin(ld.bobT)*0.15;ld.mesh.rotation.y+=dt*1.4;const pd=Math.hypot(player.position.x-ld.x,player.position.z-ld.z);if(pd<1.8){scene.remove(ld.mesh);lootDrops.splice(i,1);if(G.inventory.length<24)G.inventory.push(ld.item);G.items++;addF(ld.x,1.8,ld.z,ld.item.name,ld.item.rarityHex,false);checkMission();}}
      if(ringT>=0){const t=(now-ringT)/0.42;if(t>=1){ring.visible=false;ringT=-1;}else{ring.scale.setScalar(1+t*5.8);(ring.material as THREE.MeshBasicMaterial).opacity=0.85*(1-t);}}
      if(beamT>=0){const t=(now-beamT)/0.14;if(t>=1){beam.visible=false;beamT=-1;}else (beam.material as THREE.MeshBasicMaterial).opacity=0.9*(1-t);}
      if(G.hp<=0&&G.dead===0)G.dead=1;
      if(G.dead===1){G.dead=0;G.hp=Math.floor(G.maxHp*0.6);G.mp=Math.floor(G.maxMp*0.5);G.zen=Math.floor(G.zen*0.9);player.position.set(0,0,14);addF(0,3,14,'RENASCEU','#ff5555',true);}
      for(const wt of waterTexes)wt.offset.y=(wt.offset.y-dt*0.9)%1;
      particles.rotation.y+=dt*0.015;particles.position.y=Math.sin(now*0.3)*0.4;
      for(const c of canopies)c.rotation.y+=dt*0.03;
      sky.position.copy(camera.position);
      const camDist=8.5,camH=2.0;
      const desY=Math.max(player.position.y+1.5,player.position.y+camH+Math.sin(pitch)*camDist);
      camDesired.set(player.position.x+Math.sin(yaw)*Math.cos(pitch)*camDist,desY,player.position.z+Math.cos(yaw)*Math.cos(pitch)*camDist);
      camera.position.lerp(camDesired,qCfg.camLerp);
      camLook.set(player.position.x,player.position.y+2.1,player.position.z);
      camera.lookAt(camLook);
      sun.target.position.copy(player.position);sun.position.set(player.position.x+30,46,player.position.z+22);
      renderer.render(scene,camera);
      drawOverlay(now);
      if(frameN%6===0){const m=curMission();let mp_=0;if(m.type==='kill')mp_=Math.min(G.kills,m.target);else if(m.type==='item')mp_=Math.min(G.items,m.target);else if(m.type==='zone')mp_=G.visitedZones.has(m.target)?1:0;else if(m.type==='zen')mp_=Math.min(G.zen,m.target);
        hudRef.current={hp:G.hp,maxHp:G.maxHp,mp:G.mp,maxMp:G.maxMp,level:G.level,exp:G.exp,expNeed:expNeed(G.level),zen:Math.floor(G.zen),zoneName:cz.name,zoneColor:cz.color,mission:{text:m.text,progress:mp_,target:m.type==='zone'?1:m.target},cds:{...cds},ready:{s1:G.mp>=12,s2:G.mp>=24},inventory:[...G.inventory],equipped:{...G.equipped},bossActive:!!(boss&&boss.active),bossIdx:G.bossIdx};}
      while(floaters.length&&now-floaters[0].born>0.95)floaters.shift();
    };
    loop();
    const onResize=()=>{const w=mount.clientWidth,h=mount.clientHeight;sizeRef.current={w,h};camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);sizeOverlay();};
    window.addEventListener('resize',onResize);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',onResize);renderer.dispose();scene.traverse(o=>{if((o as THREE.Mesh).geometry)(o as THREE.Mesh).geometry?.dispose?.();if((o as THREE.Mesh).material){const mm=(o as THREE.Mesh).material;(Array.isArray(mm)?mm:[mm]).forEach((x: any)=>{x.map?.dispose?.();x.dispose?.();})}});if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);};
  },[clsId,inputRef,hudRef,overlayRef,sizeRef,quality]);
  return <div ref={mountRef} style={{position:'absolute',inset:0}}/>;
}

function Controls({inputRef,hud,clsId}: {inputRef: React.MutableRefObject<any>, hud: any, clsId: ClassId}){
  const baseRef=useRef<HTMLDivElement>(null);const[knob,setKnob]=useState({x:0,y:0});const joyId=useRef<number|null>(null);
  const jS=(e: React.PointerEvent)=>{(e.currentTarget as Element).setPointerCapture(e.pointerId);joyId.current=e.pointerId;jM(e);};
  const jM=(e: React.PointerEvent)=>{if(joyId.current!==e.pointerId)return;const r=baseRef.current!.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=r.width/2,d=Math.hypot(dx,dy);if(d>max){dx=dx/d*max;dy=dy/d*max;}setKnob({x:dx,y:dy});inputRef.current.mx=dx/max;inputRef.current.my=dy/max;};
  const jE=()=>{joyId.current=null;setKnob({x:0,y:0});inputRef.current.mx=0;inputRef.current.my=0;};
  const lkId=useRef<number|null>(null),lkLast=useRef({x:0,y:0});
  const lS=(e: React.PointerEvent)=>{(e.currentTarget as Element).setPointerCapture(e.pointerId);lkId.current=e.pointerId;lkLast.current={x:e.clientX,y:e.clientY};};
  const lM=(e: React.PointerEvent)=>{if(lkId.current!==e.pointerId)return;inputRef.current.lookDX+=e.clientX-lkLast.current.x;inputRef.current.lookDY+=e.clientY-lkLast.current.y;lkLast.current={x:e.clientX,y:e.clientY};};
  const c=CLASSES[clsId];const cds=hud?.cds||{};
  const sb=(emoji: string,style: React.CSSProperties,onD: ()=>void,cdV: number)=>(<button onPointerDown={e=>{e.stopPropagation();onD();}} style={{position:'absolute',borderRadius:'50%',color:'#fff',fontWeight:900,touchAction:'none',zIndex:3,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',...style}}><span style={{fontSize:(style as any).fontSize||22}}>{emoji}</span>{cdV>0.05&&<div style={{position:'absolute',inset:0,background:'#000a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,fontWeight:900}}>{cdV.toFixed(1)}</div>}</button>);
  return(<>
    <div onPointerDown={lS} onPointerMove={lM} onPointerUp={()=>{lkId.current=null;}} onPointerCancel={()=>{lkId.current=null;}} style={{position:'absolute',inset:0,touchAction:'none',zIndex:1}}/>
    <div ref={baseRef} onPointerDown={jS} onPointerMove={jM} onPointerUp={jE} onPointerCancel={jE} style={{position:'absolute',left:18,bottom:22,width:120,height:120,borderRadius:'50%',background:'radial-gradient(circle,#ffffff28,#00000060)',border:'2px solid #ffffff50',touchAction:'none',zIndex:3}}>
      <div style={{position:'absolute',left:'50%',top:'50%',width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:'50%',background:'radial-gradient(circle,#ffcc33,#aa7700)',border:'2px solid #fff8',transform:`translate(${knob.x}px,${knob.y}px)`,boxShadow:'0 2px 8px #000a'}}/>
    </div>
    {sb('⚔️',{right:20,bottom:22,width:82,height:82,fontSize:28,background:'radial-gradient(circle,#ff555588,#7a0000)',border:'3px solid #ff8888'} as React.CSSProperties,()=>inputRef.current.attack=true,cds.basic||0)}
    {sb(c.s1,{right:112,bottom:94,width:62,height:62,fontSize:24,background:hud?.ready?.s1&&(cds.s1||0)<=0.05?'radial-gradient(circle,#ffaa3366,#7a4400)':'#1a1a22',border:'2px solid #ffaa55',opacity:hud?.ready?.s1?1:0.5} as React.CSSProperties,()=>inputRef.current.skill1=true,cds.s1||0)}
    {sb(c.s2,{right:28,bottom:114,width:62,height:62,fontSize:24,background:hud?.ready?.s2&&(cds.s2||0)<=0.05?'radial-gradient(circle,#bb55ff66,#3a0a55)':'#1a1a22',border:'2px solid #cc88ff',opacity:hud?.ready?.s2?1:0.5} as React.CSSProperties,()=>inputRef.current.skill2=true,cds.s2||0)}
    {sb('↑',{right:116,bottom:22,width:58,height:58,fontSize:22,background:'radial-gradient(circle,#33ddff44,#0a3a6a)',border:'2px solid #7fd7ffaa'} as React.CSSProperties,()=>inputRef.current.jump=true,0)}
  </>);
}

function HUD({hud,clsId,onInv,onBoss}: {hud: any, clsId: ClassId, onInv: ()=>void, onBoss: ()=>void}){
  if(!hud)return null;
  const ch=CHARACTER_DATA[clsId];
  const BOSS_NAMES=["Dragão Mecânico","Rei dos Raios","Titã de Ferro","Devorador do Tempo","Boss Final"];
  const bar=(cur: number,max: number,c1: string,c2: string,lbl: string)=>(
    <div style={{display:'flex',alignItems:'center',gap:4,marginBottom:3}}>
      <span style={{fontSize:9,fontWeight:900,color:c1,minWidth:20,textShadow:`0 0 5px ${c1}88`}}>{lbl}</span>
      <div style={{flex:1,height:9,background:'#050a12',borderRadius:5,overflow:'hidden',border:'1px solid #ffffff11'}}>
        <div style={{width:`${Math.max(0,Math.min(100,cur/max*100))}%`,height:'100%',background:`linear-gradient(90deg,${c1},${c2})`,borderRadius:5,boxShadow:`0 0 5px ${c2}66`,transition:'width 0.25s ease'}}/>
      </div>
      <span style={{fontSize:8,color:'#66889a',minWidth:24,textAlign:'right'}}>{Math.ceil(cur)}</span>
    </div>
  );
  const m=hud.mission,mPct=m?Math.min(1,m.progress/m.target):0;
  return(<>
    <div style={{position:'absolute',top:46,left:8,zIndex:4,fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{background:'linear-gradient(160deg,#080e1ee8,#0a1422e8)',backdropFilter:'blur(6px)',border:`1px solid ${ch.accentColor}33`,borderRadius:14,padding:'8px 10px 6px',boxShadow:'0 4px 20px #0009',minWidth:185}}>
        <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:7}}>
          <div style={{width:32,height:32,borderRadius:9,background:`linear-gradient(135deg,${ch.accentColor},#111)`,border:`2px solid ${ch.accentColor}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:900,color:'#fff',flexShrink:0,boxShadow:`0 0 10px ${ch.accentColor}66`}}>{hud.level}</div>
          <div style={{flex:1}}>
            {bar(hud.hp,hud.maxHp,'#44ff77','#aaffcc','HP')}
            {bar(hud.mp,hud.maxMp,'#4499ff','#88ccff','MP')}
          </div>
        </div>
        <div style={{height:3,background:'#0a1424',borderRadius:3,overflow:'hidden',marginBottom:4}}>
          <div style={{width:`${Math.min(100,(hud.exp/hud.expNeed)*100)}%`,height:'100%',background:'linear-gradient(90deg,#ffcc33,#ff8800)',borderRadius:3,transition:'width 0.4s ease'}}/>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:8,color:'#ffcc3399',fontWeight:700}}>EXP {hud.exp}/{hud.expNeed}</span>
          <span style={{fontSize:11,color:'#ffcc33',fontWeight:900}}>💰 {hud.zen}</span>
        </div>
      </div>
    </div>
    {hud.zoneName&&<div style={{position:'absolute',top:46,left:'50%',transform:'translateX(-50%)',zIndex:4,padding:'4px 14px',background:'linear-gradient(90deg,#0009,#000a)',backdropFilter:'blur(6px)',borderRadius:20,border:`1px solid ${hud.zoneColor}55`,color:hud.zoneColor,fontSize:11,fontWeight:700,fontFamily:"'Segoe UI',sans-serif",whiteSpace:'nowrap',boxShadow:`0 0 14px ${hud.zoneColor}33`}}>📍 {hud.zoneName}</div>}
    {m&&<div style={{position:'absolute',top:84,left:'50%',transform:'translateX(-50%)',zIndex:4,padding:'5px 13px',background:'#000ae8',backdropFilter:'blur(6px)',borderRadius:12,border:'1px solid #ffffff18',maxWidth:230,textAlign:'center',fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{fontSize:9,color:'#ffcc33',fontWeight:900,letterSpacing:1,marginBottom:2}}>⚡ MISSÃO</div>
      <div style={{fontSize:10,color:'#ddeeff',marginBottom:4,lineHeight:1.3}}>{m.text}</div>
      <div style={{height:4,background:'#0a1020',borderRadius:3,overflow:'hidden',border:'1px solid #ffffff11'}}><div style={{width:`${mPct*100}%`,height:'100%',background:'linear-gradient(90deg,#22ff88,#ffcc33)',borderRadius:3}}/></div>
      <div style={{fontSize:8,color:'#666',marginTop:2}}>{m.progress}/{m.target}</div>
    </div>}
    <button onClick={onInv} style={{position:'absolute',top:190,right:8,zIndex:4,padding:'6px 11px',borderRadius:10,border:'1px solid #ffcc3344',background:'linear-gradient(135deg,#1a1200e8,#2a1800e8)',backdropFilter:'blur(4px)',color:'#ffcc33',fontSize:11,fontWeight:700,cursor:'pointer',boxShadow:'0 2px 10px #0007'}}>🎒 {hud.inventory?.length||0}</button>
    {!hud.bossActive&&<button onClick={onBoss} style={{position:'absolute',top:228,right:8,zIndex:4,padding:'7px 11px',borderRadius:10,border:'1px solid #ff5544aa',background:'linear-gradient(135deg,#8a0a00e8,#2a0505e8)',backdropFilter:'blur(4px)',color:'#fff',fontSize:11,fontWeight:900,cursor:'pointer',boxShadow:'0 0 16px #ff442244',maxWidth:135,textAlign:'right',lineHeight:1.2}}>⚔️ CHEFÃO<br/><span style={{fontSize:8,opacity:0.75,fontWeight:400}}>{BOSS_NAMES[hud.bossIdx]||'Boss Final'}</span></button>}
  </>);
}

function InventoryPanel({hud,inputRef,onClose}: {hud: any, inputRef: React.MutableRefObject<any>, onClose: ()=>void}){
  if(!hud)return null;const eq=hud.equipped||{};const rn: Record<string,string>={comum:'Comum',magico:'Mágico',raro:'Raro',excelente:'Excelente',lendario:'Lendário'};
  const slot=(s: string,label: string)=>{const it=eq[s];return(<div style={{flex:1,border:`2px solid ${it?it.rarityHex:'#333'}`,borderRadius:10,padding:'8px 6px',textAlign:'center',background:'#0a0a14',minHeight:70}}><div style={{fontSize:9,color:'#888',marginBottom:4,textTransform:'uppercase'}}>{label}</div>{it?<><div style={{fontSize:18}}>{s==='arma'?'⚔️':'🛡️'}</div><div style={{fontSize:10,color:it.rarityHex,fontWeight:700}}>{it.name}{it.plus>0?` +${it.plus}`:''}</div><div style={{fontSize:9,color:'#aaa'}}>{s==='arma'?`+${it.atk} ATK`:`+${it.def} DEF`}</div></>:<div style={{color:'#444',fontSize:11,paddingTop:16}}>vazio</div>}</div>);};
  return(<div onClick={onClose} style={{position:'fixed',inset:0,background:'#000b',zIndex:50,display:'flex',alignItems:'center',justifyContent:'center',padding:14}}>
    <div onClick={e=>e.stopPropagation()} style={{width:'100%',maxWidth:400,maxHeight:'82vh',overflowY:'auto',background:'linear-gradient(160deg,#101828,#080e18)',border:'2px solid #22ff8844',borderRadius:16,padding:14,boxShadow:'0 0 40px #000'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><h3 style={{color:'#22ff88',fontFamily:'Georgia,serif',fontSize:17,margin:0}}>🎒 Inventário</h3><button onClick={onClose} style={{background:'#333',border:'none',borderRadius:6,color:'#aaa',padding:'4px 10px',cursor:'pointer',fontSize:14}}>✕</button></div>
      <div style={{fontSize:11,color:'#888',marginBottom:6}}>Equipamento Atual</div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>{slot('arma','Arma')}{slot('armadura','Armadura')}</div>
      <div style={{fontSize:11,color:'#888',marginBottom:6}}>Mochila ({hud.inventory?.length||0}/24)</div>
      {(!hud.inventory||hud.inventory.length===0)&&<div style={{color:'#555',fontSize:12,textAlign:'center',padding:'18px 0'}}>Nenhum item — derrote inimigos para conseguir loot!</div>}
      <div style={{display:'flex',flexDirection:'column',gap:6}}>{(hud.inventory||[]).map((it: Item)=>(<div key={it.uid} style={{display:'flex',alignItems:'center',gap:8,padding:'7px 9px',border:`1px solid ${it.rarityHex}55`,borderRadius:9,background:'#0a0a1488'}}><span style={{fontSize:18}}>{it.slot==='arma'?'⚔️':'🛡️'}</span><div style={{flex:1}}><div style={{fontSize:12,color:it.rarityHex,fontWeight:700}}>{it.name}{it.plus>0&&<span style={{color:'#ffcc33'}}> +{it.plus}</span>}</div><div style={{fontSize:10,color:'#888'}}>{rn[it.rarity]} · {it.slot==='arma'?`⚔️ ${it.atk}`:`🛡️ ${it.def}`}</div></div><button onClick={()=>inputRef.current.equipItem=it.uid} style={{padding:'4px 9px',borderRadius:6,border:'1px solid #33ff99',background:'#33ff9922',color:'#33ff99',fontSize:10,fontWeight:700,cursor:'pointer'}}>Equipar</button><button onClick={()=>inputRef.current.sellItem=it.uid} style={{padding:'4px 7px',borderRadius:6,border:'1px solid #ffcc3355',background:'#ffcc3311',color:'#ffcc33',fontSize:10,cursor:'pointer'}}>💰</button></div>))}</div>
    </div>
  </div>);
}

function CharCard({id,sel,onSel}: {id: ClassId, sel: ClassId|null, onSel: (id: ClassId)=>void}){
  const ch=CHARACTER_DATA[id],on=sel===id,hex=ch.primaryColor;
  return(<div onClick={()=>onSel(id)} style={{cursor:'pointer',width:'clamp(130px,28vw,160px)',borderRadius:16,background:on?`linear-gradient(160deg,${hex}30,#0d1424)`:'linear-gradient(160deg,#0e1e2e,#060c14)',border:`2px solid ${on?hex:'#1e2e3e'}`,transform:on?'scale(1.06)':'scale(1)',transition:'all .22s cubic-bezier(0.34,1.56,0.64,1)',boxShadow:on?`0 0 30px ${hex}66,0 8px 28px #0008`:'0 4px 16px #0007',flexShrink:0}}>
    <div style={{height:'clamp(120px,26vw,155px)',borderRadius:'14px 14px 0 0',overflow:'hidden',position:'relative',background:`linear-gradient(160deg,${hex}22,#060c14)`}}>
      <img src={ch.thumbnail} alt={ch.name} style={{width:'100%',height:'130%',objectFit:'cover',objectPosition:'center top',filter:on?'brightness(1.1)':'brightness(0.88)',transition:'filter .22s'}}/>
      <div style={{position:'absolute',inset:0,background:`linear-gradient(180deg,transparent 52%,${hex}30 100%)`}}/>
      {CLASSES[id].raro&&<div style={{position:'absolute',top:8,right:8,background:'linear-gradient(135deg,#ffd700,#ff8800)',borderRadius:8,padding:'2px 7px',fontSize:9,fontWeight:900,color:'#1a0000',boxShadow:'0 0 10px #ffd70088'}}>★ RARO</div>}
    </div>
    <div style={{padding:'10px 10px 14px'}}>
      <div style={{color:'#fff',fontWeight:900,fontSize:13,marginBottom:2}}>{ch.name}</div>
      <div style={{color:hex,fontSize:10,fontWeight:700,marginBottom:5,textShadow:`0 0 8px ${hex}88`}}>{ch.role}</div>
      <div style={{fontSize:8.5,color:'#7a9aaa',lineHeight:1.4,marginBottom:7}}>{ch.description.slice(0,54)}…</div>
      <div style={{padding:'4px 8px',background:`${hex}18`,border:`1px solid ${hex}44`,borderRadius:6,color:hex,fontSize:8.5,fontWeight:700}}>⚡ {ch.power}</div>
    </div>
  </div>);
}
function Picker({onPick,onBack}: {onPick: (id: ClassId)=>void, onBack: ()=>void}){
  const[sel,setSel]=useState<ClassId|null>(null);
  const selCh=sel?CHARACTER_DATA[sel]:null;
  const row=(label: string,labelColor: string,ids: ClassId[])=>(
    <div style={{marginBottom:16,width:'100%'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10,padding:'0 16px'}}>
        <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${labelColor}44)`}}/>
        <span style={{fontSize:10,color:labelColor,fontWeight:900,letterSpacing:2.5,textTransform:'uppercase'}}>{label}</span>
        <div style={{flex:1,height:1,background:`linear-gradient(90deg,${labelColor}44,transparent)`}}/>
      </div>
      <div style={{display:'flex',gap:10,overflowX:'auto',padding:'4px 16px 8px',scrollbarWidth:'none'}}>
        {ids.map(id=><CharCard key={id} id={id} sel={sel} onSel={setSel}/>)}
      </div>
    </div>
  );
  return(<div style={{position:'fixed',inset:0,background:'linear-gradient(160deg,#060a14 0%,#0c1628 50%,#060a10 100%)',fontFamily:"'Segoe UI',sans-serif",display:'flex',flexDirection:'column',overflowY:'auto'}}>
    <style>{`@keyframes pickerShine{from{background-position:200% 0}to{background-position:-200% 0}}`}</style>
    {/* Header */}
    <div style={{padding:'14px 16px 0',display:'flex',alignItems:'center',gap:10,flexShrink:0}}>
      <button onClick={onBack} style={{padding:'7px 14px',borderRadius:9,border:'1px solid #ffffff33',background:'#0009',color:'#fff',fontSize:13,cursor:'pointer'}}>← Menu</button>
      <div style={{flex:1,textAlign:'center'}}>
        <h1 style={{fontFamily:'Georgia,serif',fontSize:'clamp(20px,5vw,34px)',margin:0,background:'linear-gradient(90deg,#22ff88,#44aaff,#ff6b35,#22ff88)',backgroundSize:'200% 100%',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:900,letterSpacing:2,animation:'pickerShine 4s linear infinite'}}>ROBÔS DO LUCCA</h1>
        <p style={{color:'#5a9a7a',fontSize:10,margin:'3px 0 0',letterSpacing:3,textTransform:'uppercase'}}>Escolha seu personagem</p>
      </div>
      <div style={{width:80}}/>
    </div>
    {/* Character rows */}
    <div style={{flex:1,paddingTop:16}}>
      {row('★ Classes Raras','#ffcc33',['espinhoso','senhorTempo','ostronauti','magico'] as ClassId[])}
      {row('Classes Comuns','#88aacc',['martelaca','lancaChamas','cabecaDura'] as ClassId[])}
    </div>
    {/* Bottom confirm area */}
    <div style={{padding:'12px 16px 24px',background:'linear-gradient(0deg,#060a14ee,transparent)',flexShrink:0,display:'flex',alignItems:'center',gap:12}}>
      {selCh?<div style={{display:'flex',alignItems:'center',gap:10,flex:1}}>
        <div style={{width:44,height:52,borderRadius:10,overflow:'hidden',border:`2px solid ${selCh.accentColor}66`,flexShrink:0}}>
          <img src={selCh.thumbnail} style={{width:'100%',height:'130%',objectFit:'cover',objectPosition:'top'}}/>
        </div>
        <div>
          <div style={{color:'#fff',fontWeight:900,fontSize:14}}>{selCh.name}</div>
          <div style={{color:selCh.accentColor,fontSize:10,fontWeight:700}}>{selCh.role}</div>
          <div style={{fontSize:9,color:'#888'}}>{selCh.power}</div>
        </div>
      </div>:<div style={{flex:1,color:'#5a7a8a',fontSize:12,fontStyle:'italic'}}>Toque num robô para selecionar</div>}
      <button disabled={!sel} onClick={()=>sel&&onPick(sel)} style={{padding:'14px 28px',fontSize:16,fontWeight:900,fontFamily:'Georgia,serif',borderRadius:12,border:`2px solid ${selCh?selCh.accentColor:'#333'}`,background:sel?`linear-gradient(135deg,${selCh!.primaryColor}cc,${selCh!.accentColor}44)`:'#111',color:sel?'#fff':'#444',cursor:sel?'pointer':'not-allowed',boxShadow:sel?`0 0 28px ${selCh!.accentColor}55`:'',transition:'all .2s',whiteSpace:'nowrap'}}>▶ BATALHAR</button>
    </div>
  </div>);
}

function Game3D({clsId,onBack}: {clsId: ClassId, onBack: (st: any)=>void}){
  const inputRef=useRef({mx:0,my:0,lookDX:0,lookDY:0,jump:false,attack:false,skill1:false,skill2:false,equipItem:null as string|null,sellItem:null as string|null,summonBoss:false,keys:{} as Record<string,boolean>});
  const hudRef=useRef<any>(null),sizeRef=useRef({w:360,h:640}),overlayRef=useRef<HTMLCanvasElement>(null);
  const[hud,setHud]=useState<any>(null);const[showInv,setShowInv]=useState(false);
  const[quality,setQuality]=useState<Quality>(()=>IS_MOBILE?'low':'medium');
  const[showQ,setShowQ]=useState(false);
  useEffect(()=>{
    const dn=(e: KeyboardEvent)=>{inputRef.current.keys[e.key.toLowerCase()]=true;if(e.key===' '){inputRef.current.jump=true;e.preventDefault();}if(e.key==='i')setShowInv(v=>!v);};
    const up=(e: KeyboardEvent)=>{inputRef.current.keys[e.key.toLowerCase()]=false;};
    window.addEventListener('keydown',dn);window.addEventListener('keyup',up);
    const iv=setInterval(()=>{if(hudRef.current)setHud(hudRef.current);},140);
    return()=>{window.removeEventListener('keydown',dn);window.removeEventListener('keyup',up);clearInterval(iv);};
  },[]);
  const qLabel: Record<Quality,string>={low:'🟢 Baixo',medium:'🟡 Médio',high:'🔴 Alto'};
  const c=CLASSES[clsId];
  return(<div style={{position:'fixed',inset:0,overflow:'hidden',background:'#7bceef'}}>
    <Scene3D clsId={clsId} inputRef={inputRef} hudRef={hudRef} overlayRef={overlayRef} sizeRef={sizeRef} quality={quality}/>
    <canvas ref={overlayRef} style={{position:'absolute',inset:0,zIndex:2,pointerEvents:'none'}}/>
    <HUD hud={hud} clsId={clsId} onInv={()=>setShowInv(v=>!v)} onBoss={()=>{inputRef.current.summonBoss=true;}}/>
    <div style={{position:'absolute',top:46,left:8,zIndex:6,display:'flex',flexDirection:'column',alignItems:'flex-start',gap:4}}>
      <button onPointerDown={e=>{e.stopPropagation();setShowQ(v=>!v);}} style={{padding:'3px 8px',borderRadius:7,border:'1px solid #ffffff33',background:'#0009',color:'#aaffcc',fontSize:10,fontWeight:700,cursor:'pointer',touchAction:'none',letterSpacing:1}}>⚙️ {qLabel[quality]}</button>
      {showQ&&(['low','medium','high'] as Quality[]).map(q=><button key={q} onPointerDown={e=>{e.stopPropagation();setQuality(q);setShowQ(false);}} style={{padding:'3px 8px',borderRadius:7,border:`1px solid ${q===quality?'#22ff88':'#ffffff22'}`,background:q===quality?'#22ff8822':'#0009',color:q===quality?'#22ff88':'#ccc',fontSize:10,fontWeight:700,cursor:'pointer',touchAction:'none'}}>{qLabel[q]}</button>)}
    </div>
    <Controls inputRef={inputRef} hud={hud} clsId={clsId}/>
    {showInv&&<InventoryPanel hud={hud} inputRef={inputRef} onClose={()=>setShowInv(false)}/>}
    <div style={{position:'absolute',top:0,left:0,right:0,height:42,background:'linear-gradient(180deg,#000000cc,#00000000)',display:'flex',alignItems:'center',padding:'0 10px',gap:8,zIndex:5}}>
      <span style={{color:c.glow,fontWeight:900,fontSize:14,fontFamily:'Georgia,serif'}}>{c.name}</span><div style={{flex:1}}/>
      <button onClick={()=>{const h=hudRef.current||{};onBack({level:h.level||1,zen:h.zen||0,bossIdx:h.bossIdx||0,inventory:h.inventory||[],equipped:h.equipped||{arma:null,armadura:null}});}} style={{padding:'4px 10px',borderRadius:7,border:'1px solid #fff5',background:'#0008',color:'#fff',fontSize:12,cursor:'pointer'}}>← Sair</button>
    </div>
    <div style={{position:'absolute',bottom:2,left:'50%',transform:'translateX(-50%)',color:'#fff8',fontSize:9,zIndex:3,fontFamily:"'Segoe UI',sans-serif",textAlign:'center',pointerEvents:'none'}}>Arraste = câmera · J ataca · K/L skills · I inventário · Shift corre</div>
  </div>);
}

function HeroFigure({id,i,onClick}: {id: ClassId, i: number, onClick: ()=>void}){
  const ch=CHARACTER_DATA[id];
  return(<div onClick={onClick} style={{position:'relative',display:'flex',flexDirection:'column',alignItems:'center',cursor:'pointer',animation:`rdlFloat ${2.6+i*0.2}s ease-in-out ${i*0.15}s infinite`}}>
    {CLASSES[id].raro&&<div style={{position:'absolute',top:-8,right:-3,zIndex:3,background:'linear-gradient(135deg,#ffd700,#ff8800)',borderRadius:6,padding:'1px 5px',fontSize:7.5,fontWeight:900,color:'#1a0000',boxShadow:'0 0 8px #ffd70077'}}>★</div>}
    <div style={{width:'clamp(52px,11vw,64px)',height:'clamp(62px,14vw,78px)',borderRadius:12,overflow:'hidden',border:`2px solid ${ch.accentColor}77`,boxShadow:`0 0 18px ${ch.accentColor}55,0 4px 12px #0008`,background:`linear-gradient(160deg,${ch.primaryColor}33,#060c14)`,position:'relative'}}>
      <img src={ch.thumbnail} alt={ch.name} style={{width:'100%',height:'125%',objectFit:'cover',objectPosition:'center top'}}/>
      <div style={{position:'absolute',inset:0,background:`linear-gradient(180deg,transparent 60%,${ch.primaryColor}44 100%)`}}/>
    </div>
    <div style={{width:'clamp(52px,11vw,64px)',height:5,marginTop:2,borderRadius:'50%',background:`radial-gradient(ellipse,${ch.accentColor}77,transparent 70%)`}}/>
    <div style={{fontSize:'clamp(6px,1.3vw,7.5px)',color:'#eafff4',fontWeight:800,marginTop:2,textShadow:'0 1px 3px #000',whiteSpace:'nowrap',background:'#000a',borderRadius:4,padding:'1px 4px'}}>{ch.name}</div>
  </div>);
}

function MainMenu({profile,onBattle,onResetProfile,onSetNickname,onBosses,onCityMap,onPowers}: {profile: Profile, onBattle: ()=>void, onResetProfile: ()=>void, onSetNickname: (n: string)=>void, onBosses: ()=>void, onCityMap: ()=>void, onPowers: ()=>void}){
  const[toast,setToast]=useState<string|null>(null);
  const[showSet,setShowSet]=useState(false);
  const[nickIn,setNickIn]=useState(profile?.nickname||'Lucca');
  const[confirmReset,setConfirmReset]=useState(false);
  const poke=(l: string)=>{setToast(l+' — em breve! 🚧');setTimeout(()=>setToast(null),1600);};
  const MENU=[{ic:'⚔️',l:'Batalhar',fn:onBattle,ac:'#22ff88'},{ic:'🤖',l:'Escolher',fn:onBattle,ac:'#44aaff'},{ic:'👹',l:'Chefões',fn:onBosses,ac:'#ff5522'},{ic:'🗺️',l:'Cidade',fn:onCityMap,ac:'#22ddff'},{ic:'⚡',l:'Poderes',fn:onPowers,ac:'#cc44ff'},{ic:'🏆',l:'Ranking',fn:()=>poke('Rankings'),ac:'#ffcc33'}];
  const HORDER: ClassId[]=[...MENU_CHAR_ORDER as unknown as ClassId[]];
  const chip=(ic: string,val: number)=>(<div style={{display:'flex',alignItems:'center',gap:3,background:'#0009',border:'1px solid #ffffff22',borderRadius:14,padding:'2px 4px 2px 7px'}}><span style={{fontSize:11}}>{ic}</span><span style={{color:'#fff',fontSize:11,fontWeight:800}}>{val}</span><span onClick={()=>poke('Comprar')} style={{width:15,height:15,borderRadius:5,background:'linear-gradient(135deg,#3ad24a,#1a8a2a)',color:'#fff',fontSize:12,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',lineHeight:'1'}}>+</span></div>);
  return(<div style={{position:'fixed',inset:0,overflow:'hidden',fontFamily:"'Segoe UI',sans-serif",background:'linear-gradient(180deg,#5ec3e8 0%,#7fcfe0 38%,#9fd9c8 60%,#3f7a3a 100%)'}}>
    <style>{`@keyframes rdlFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes rdlGlow{0%,100%{filter:drop-shadow(0 0 6px rgba(34,255,136,0.4))}50%{filter:drop-shadow(0 0 16px rgba(68,221,255,0.66))}}@keyframes rdlPulse{0%,100%{box-shadow:0 0 16px rgba(34,255,136,0.33),0 5px 0 #0a4a1a}50%{box-shadow:0 0 32px rgba(85,255,153,0.8),0 5px 0 #0a4a1a}}@keyframes rdlDrift{from{transform:translateY(6px)}to{transform:translateY(-10px)}}`}</style>
    <div style={{position:'absolute',inset:0,pointerEvents:'none'}}>
      {[[14,0.42,46,'#cfe6f0'],[26,0.30,62,'#bcdcea'],[70,0.36,54,'#c6e2ee'],[82,0.26,70,'#b4d6e6']].map((t,i)=><div key={i} style={{position:'absolute',left:t[0]+'%',bottom:'32%',width:(t[1] as number*40)+'px',height:t[2]+'%',background:`linear-gradient(180deg,${t[3]},#7fb0c0)`,borderRadius:'6px 6px 0 0',opacity:0.85,boxShadow:'0 0 20px #ffffff33'}}/>)}
      {[[6,90],[92,100],[40,70]].map((t,i)=><div key={'st'+i} style={{position:'absolute',left:t[0]+'%',bottom:'30%'}}><div style={{width:8,height:t[1]+'px',background:'#2a1d10',margin:'0 auto',borderRadius:4}}/><div style={{width:54,height:30,marginTop:-14,borderRadius:'50%',background:'radial-gradient(circle,#3aa83a,#1c6a22)',boxShadow:'0 0 24px rgba(68,255,136,0.33)'}}/></div>)}
      <div style={{position:'absolute',left:0,right:0,bottom:0,height:'34%',background:'linear-gradient(180deg,#4a8a44,#2f5e2c)'}}/>
      <div style={{position:'absolute',left:'50%',bottom:'6%',transform:'translateX(-50%)',width:'74%',height:'26%',borderRadius:'50%',background:'radial-gradient(ellipse,rgba(200,216,220,0.63),rgba(122,154,138,0) 70%)'}}/>
      {[[3,'#66ccff'],[95,'#66ccff'],[10,'#99ccff'],[88,'#77ddff']].map((c,i)=><div key={'cr'+i} style={{position:'absolute',left:c[0]+'%',bottom:'24%',width:0,height:0,borderLeft:'7px solid transparent',borderRight:'7px solid transparent',borderBottom:`26px solid ${c[1]}`,opacity:0.8,filter:'drop-shadow(0 0 8px '+c[1]+')'}}/>)}
      {Array.from({length:12}).map((_,i)=><div key={'p'+i} style={{position:'absolute',left:(8+i*7.5)+'%',top:(20+(i*13)%55)+'%',width:4,height:4,borderRadius:'50%',background:'#bfffdd',boxShadow:'0 0 6px #88ffcc',opacity:0.7,animation:`rdlDrift ${3+i%4}s ease-in-out ${i*0.3}s infinite alternate`}}/>)}
    </div>
    <div style={{position:'absolute',top:0,left:0,right:0,display:'flex',justifyContent:'space-between',alignItems:'flex-start',padding:'8px 10px',zIndex:5}}>
      <div onClick={()=>setShowSet(true)} style={{display:'flex',alignItems:'center',gap:7,background:'#0009',borderRadius:14,padding:'5px 8px 5px 5px',border:'1px solid #44ddff44',cursor:'pointer'}}>
        <div style={{width:36,height:36,borderRadius:10,background:'radial-gradient(circle at 35% 30%,#99eeff,#2a6a8a)',border:'2px solid #7fe0ff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>🤖</div>
        <div>
          <div style={{color:'#cfeaff',fontSize:9,fontWeight:700,letterSpacing:0.5,marginBottom:1}}>{profile.nickname} ⚙️</div>
          <div style={{display:'flex',alignItems:'center',gap:5}}><span style={{color:'#fff',fontSize:10,fontWeight:700}}>Nv</span><span style={{color:'#7fe0ff',fontWeight:900,fontSize:13}}>{profile.level}</span><div style={{width:74,height:6,background:'#0a1a2a',borderRadius:4,overflow:'hidden'}}><div style={{width:`${Math.min(100,(profile.xp||0)/expNeed(profile.level||1)*100)}%`,height:'100%',background:'linear-gradient(90deg,#33ddff,#22ff88)'}}/></div></div>
        </div>
      </div>
      <div style={{display:'flex',gap:5,flexWrap:'wrap',justifyContent:'flex-end'}}>{chip('⚡',profile.energy)}{chip('🪙',profile.coins)}{chip('💎',profile.gems)}</div>
    </div>
    <div onClick={()=>poke('Eventos especiais')} style={{position:'absolute',top:62,right:10,zIndex:5,display:'flex',flexDirection:'column',alignItems:'center',cursor:'pointer'}}><div style={{fontSize:26,filter:'drop-shadow(0 0 8px rgba(255,204,0,0.53))'}}>🎁</div><div style={{fontSize:8,color:'#fff',fontWeight:700,textShadow:'0 1px 2px #000'}}>Eventos</div></div>
    <div style={{position:'absolute',top:64,left:0,right:0,textAlign:'center',zIndex:4,animation:'rdlGlow 3s ease-in-out infinite'}}>
      <div style={{display:'inline-block',lineHeight:0.92}}>
        <div style={{fontFamily:'Georgia,serif',fontWeight:900,fontSize:'clamp(30px,11vw,58px)',letterSpacing:1,background:'linear-gradient(180deg,#dff4ff,#7fb8d8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>ROBÔS</div>
        <div style={{fontFamily:'Georgia,serif',fontWeight:900,fontSize:'clamp(34px,13vw,68px)',letterSpacing:1,background:'linear-gradient(180deg,#6cff9a,#1fa84a)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>DO LUCCA</div>
      </div>
    </div>
    <div style={{position:'absolute',left:6,top:'30%',transform:'translateY(-50%)',zIndex:5,display:'flex',flexDirection:'column',gap:6,background:'#00000055',borderRadius:14,padding:'8px 5px',border:'1px solid #ffffff1a'}}>
      {MENU.map((m,i)=><div key={i} onClick={m.fn} style={{display:'flex',flexDirection:'column',alignItems:'center',cursor:'pointer',width:52}}><div style={{width:40,height:40,borderRadius:12,background:`linear-gradient(160deg,${m.ac}22,#0a1424)`,border:`1.5px solid ${m.ac}55`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,boxShadow:`0 2px 8px #0007,0 0 8px ${m.ac}22`,transition:'all .18s'}}>{m.ic}</div><div style={{fontSize:7.5,color:m.ac,fontWeight:700,marginTop:2,textShadow:'0 1px 2px #000'}}>{m.l}</div></div>)}
    </div>
    <div style={{position:'absolute',left:0,right:0,bottom:'20%',display:'flex',justifyContent:'center',alignItems:'flex-end',gap:4,zIndex:3,padding:'0 8px 0 64px',flexWrap:'nowrap'}}>
      {HORDER.map((id,i)=><HeroFigure key={id} id={id} i={i} onClick={onBattle}/>)}
    </div>
    <button onClick={onBattle} style={{position:'absolute',left:'50%',bottom:'7%',transform:'translateX(-50%)',zIndex:6,padding:'14px 46px',fontFamily:'Georgia,serif',fontWeight:900,fontSize:24,color:'#fff',border:'2px solid #aaffcc',borderRadius:14,background:'linear-gradient(180deg,#46e85a,#1d9a32)',cursor:'pointer',letterSpacing:1,textShadow:'0 2px 3px #0a4a1a',animation:'rdlPulse 2s ease-in-out infinite'}}>BATALHAR</button>
    <div onClick={()=>poke('Chat do Lucca')} style={{position:'absolute',right:10,bottom:'4%',zIndex:5,display:'flex',alignItems:'center',gap:5,background:'#0009',border:'1px solid #44ddff44',borderRadius:14,padding:'6px 12px',cursor:'pointer'}}><span style={{fontSize:14}}>💬</span><span style={{color:'#fff',fontSize:11,fontWeight:700}}>Chat do Lucca</span></div>
    {showSet&&<div onClick={()=>{setShowSet(false);setConfirmReset(false);}} style={{position:'fixed',inset:0,background:'#000c',zIndex:50,display:'flex',alignItems:'center',justifyContent:'center',padding:14}}>
      <div onClick={e=>e.stopPropagation()} style={{width:'100%',maxWidth:340,background:'linear-gradient(160deg,#102030,#070a14)',border:'2px solid #44ddff55',borderRadius:16,padding:16,boxShadow:'0 0 30px #000',fontFamily:"'Segoe UI',sans-serif"}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}><h3 style={{color:'#44ddff',fontFamily:'Georgia,serif',fontSize:17,margin:0}}>⚙️ Conta</h3><button onClick={()=>{setShowSet(false);setConfirmReset(false);}} style={{background:'#333',border:'none',borderRadius:6,color:'#aaa',padding:'4px 10px',cursor:'pointer'}}>✕</button></div>
        <div style={{fontSize:10,color:'#7a9aaa',marginBottom:4,textTransform:'uppercase',letterSpacing:1}}>Nickname</div>
        <div style={{display:'flex',gap:6,marginBottom:14}}>
          <input value={nickIn} onChange={e=>setNickIn(e.target.value.slice(0,20))} style={{flex:1,padding:'8px 10px',borderRadius:8,border:'1px solid #44ddff55',background:'#0a1424',color:'#fff',fontSize:13,outline:'none'}}/>
          <button onClick={()=>{onSetNickname(nickIn);setToast('Nickname salvo!');setTimeout(()=>setToast(null),1400);}} style={{padding:'8px 12px',borderRadius:8,border:'1px solid #22ff88',background:'#22ff8822',color:'#22ff88',fontSize:12,fontWeight:700,cursor:'pointer'}}>Salvar</button>
        </div>
        <div style={{fontSize:10,color:'#7a9aaa',marginBottom:4,textTransform:'uppercase',letterSpacing:1}}>Progresso</div>
        <div style={{fontSize:11,color:'#bcd',marginBottom:3}}>Conta: <span style={{color:'#7fe0ff'}}>{profile.isGuest?'Convidado':'Vinculada'}</span> · ID <code style={{color:'#888',fontSize:10}}>{profile.userId.slice(0,12)}</code></div>
        <div style={{fontSize:11,color:'#bcd',marginBottom:3}}>💰 {profile.coins} moedas · 💎 {profile.gems} gemas · ⚡ {profile.energy} energia</div>
        <div style={{fontSize:10,color:'#5a7a8a',marginBottom:12}}>Salvo em: {new Date(profile.lastSavedAt).toLocaleString('pt-BR')}</div>
        {!confirmReset?<button onClick={()=>setConfirmReset(true)} style={{width:'100%',padding:'9px 12px',borderRadius:8,border:'1px solid #ff554455',background:'#ff554411',color:'#ff8877',fontSize:12,fontWeight:700,cursor:'pointer'}}>🗑️ Apagar progresso</button>:<div style={{padding:10,background:'#3a0a0a55',border:'1px solid #ff554477',borderRadius:8}}>
          <div style={{fontSize:11,color:'#ffaaaa',marginBottom:8}}>Tem certeza? Tudo será apagado.</div>
          <div style={{display:'flex',gap:6}}><button onClick={()=>{onResetProfile();setShowSet(false);setConfirmReset(false);}} style={{flex:1,padding:'8px',borderRadius:7,border:'1px solid #ff5544',background:'#ff442233',color:'#fff',fontSize:12,fontWeight:700,cursor:'pointer'}}>Sim, apagar</button><button onClick={()=>setConfirmReset(false)} style={{flex:1,padding:'8px',borderRadius:7,border:'1px solid #888',background:'#222',color:'#fff',fontSize:12,cursor:'pointer'}}>Cancelar</button></div>
        </div>}
        <div style={{marginTop:14,paddingTop:10,borderTop:'1px solid #ffffff15',fontSize:9,color:'#5a7a8a',lineHeight:1.5}}>💾 Auto-save automático. Trocar conta Google/email — em breve.</div>
      </div>
    </div>}
    {toast&&<div style={{position:'absolute',left:'50%',top:'42%',transform:'translateX(-50%)',zIndex:10,background:'#000c',color:'#fff',padding:'10px 18px',borderRadius:12,border:'1px solid #44ddff55',fontSize:13,fontWeight:700,boxShadow:'0 0 24px #000'}}>{toast}</div>}
  </div>);
}

function BootScreen(){
  return(<div style={{position:'fixed',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:'linear-gradient(180deg,#0c1f2e,#06080e)',fontFamily:"'Segoe UI',sans-serif",gap:14,padding:20}}>
    <div style={{fontFamily:'Georgia,serif',fontWeight:900,fontSize:'clamp(28px,8vw,42px)',background:'linear-gradient(90deg,#22ff88,#44aaff,#22ff88)',backgroundSize:'200% 100%',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',animation:'rdlShine 2.4s linear infinite',letterSpacing:1}}>ROBÔS DO LUCCA</div>
    <div style={{color:'#7fc',fontSize:11,letterSpacing:3,textTransform:'uppercase',fontWeight:700}}>Aventura, Amizade, Descoberta</div>
    <div style={{marginTop:18,width:220,height:5,background:'#0e2434',borderRadius:3,overflow:'hidden',border:'1px solid #22ff8833'}}><div style={{width:'100%',height:'100%',background:'linear-gradient(90deg,#22ff88,#44aaff,#22ff88)',backgroundSize:'200% 100%',animation:'rdlShine 1.4s linear infinite'}}/></div>
    <div style={{color:'#5a8a8a',fontSize:11,marginTop:6,fontWeight:600}}>Carregando perfil…</div>
    <style>{`@keyframes rdlShine{from{background-position:200% 0}to{background-position:-200% 0}}`}</style>
  </div>);
}

export default function App(){
  const[status,setStatus]=useState<'loading'|'ready'>('loading');
  const[profile,setProfile]=useState<Profile|null>(null);
  const[screen,setScreen]=useState<'menu'|'picker'|'game'|'bosses'|'citymap'|'powers'>('menu');
  const[clsId,setClsId]=useState<ClassId|null>(null);
  const profileRef=useRef<Profile|null>(null);profileRef.current=profile;
  useEffect(()=>{
    try{
      let p=loadProfile();
      if(!p){p=createGuestProfile('Lucca');saveProfile(p);}
      setProfile(p);setStatus('ready');
    }catch(e){
      const p=createGuestProfile('Lucca');setProfile(p);setStatus('ready');
    }
  },[]);
  useEffect(()=>{if(!profile)return;const t=setTimeout(()=>{saveProfile(profile);},700);return()=>clearTimeout(t);},[profile]);
  useEffect(()=>{if(status!=='ready')return;const iv=setInterval(()=>{const p=profileRef.current;if(p)saveProfile(p);},20000);return()=>clearInterval(iv);},[status]);
  const onResetProfile=()=>{clearProfile();const fresh=createGuestProfile('Lucca');saveProfile(fresh);setProfile(fresh);setScreen('menu');};
  const onSetNickname=(n: string)=>setProfile(p=>p?updateProgress(p,{nickname:String(n||'Lucca').slice(0,20)}):p);
  if(status==='loading')return <BootScreen/>;
  if(!profile)return <BootScreen/>;
  if(screen==='bosses')return <BossScreen onBack={()=>setScreen('menu')} bossIdx={(profile.bossProgress?.defeatedIdx??-1)+1}/>;
  if(screen==='citymap')return <CityMapScreen onBack={()=>setScreen('menu')}/>;
  if(screen==='powers')return <PowersScreen onBack={()=>setScreen('menu')}/>;
  if(screen==='menu')return <MainMenu profile={profile} onBattle={()=>setScreen('picker')} onResetProfile={onResetProfile} onSetNickname={onSetNickname} onBosses={()=>setScreen('bosses')} onCityMap={()=>setScreen('citymap')} onPowers={()=>setScreen('powers')}/>;
  if(screen==='picker')return <Picker onPick={(id)=>{setProfile(p=>p?updateProgress(p,{selectedRobot:id}):p);setClsId(id);setScreen('game');}} onBack={()=>setScreen('menu')}/>;
  return <Game3D clsId={clsId!} onBack={(st)=>{if(st){setProfile(p=>p?updateProgress(p,{coins:(p.coins||0)+Math.floor(st.zen||0),level:Math.max(p.level||1,st.level||1),bossProgress:{defeatedIdx:Math.max(p.bossProgress?.defeatedIdx??-1,(st.bossIdx||0)-1)},inventory:st.inventory||p.inventory,equipped:st.equipped||p.equipped}):p);}setScreen('menu');}}/>;
}
