import {buildLairMarkers,lairs,regionalGuides,regionalEncounter,retreatRadius} from './lib/regional-bosses';
import port from './data/port-quest.json';
import {buildPortQuest,crossesFlightRing} from './lib/port-quest';
import {MissionJournal,activeMission} from './components/MissionJournal';
import quest from './data/tower-quest.json';
import {actAtTower, buildTowerQuest, collectGear} from './lib/tower-quest';
import {buildCityLagoon, bridgeFloor} from './lib/city-lagoon';
import {coastalSky} from './lib/coastal-sky';
import { AdventureMap, regionNames } from './components/AdventureMap';
import { buildAdventureWorld } from './lib/adventure-world';
import { portalAt, portalPoint, regionAt } from './lib/exploration';
import { batchRigidPieces } from './lib/static-meshes';
import { loadProfile, saveProfile, qualities, type Profile, type Item, type ClassId, type SavedRun, type Quality } from './lib/profile';
import { qualityNames, controlRenderer } from './lib/render-quality';
import { ProgressSettings } from './components/ProgressSettings';
import cityArtwork from './assets/IMG_4581_1780875254934.webp';
import { GameIcon, type IconName } from './components/GameIcon';
import { buildLighthousePlaza, moveInPlaza, PLAZA_GOALS, type PlazaStage } from './lib/lighthouse-plaza';
import { buildOstronauti } from './lib/ostronauti';
import { useState, useRef, useEffect, useCallback } from "react";
import * as THREE from "three";
import { CHARACTER_DATA, MENU_CHAR_ORDER } from './data/characters';
import BossScreen from './components/BossScreen';
import CityMapScreen from './components/CityMapScreen';
import PowersScreen from './components/PowersScreen';

const CLASSES = {
  espinhoso:   {name:"Espinhoso",        color:0x228833,glow:"#44ff88",role:"Defensor",   power:"Barreira Espinhosa",  s1:"bolt",s2:"impact"},
  senhorTempo: {name:"Senhor do Tempo", color:0x1a3a8a,glow:"#44aaff",role:"Manipulador",power:"Manipulação Temporal",s1:"clock",s2:"pause"},
  ostronauti:  {name:"Ostronauti",      color:0x2255cc,glow:"#22ddff",role:"Ofensivo",   power:"Propulsor Galáctico", s1:"orbit",s2:"impact"},
  martelaca:   {name:"Martelaça",       color:0xddaa22,glow:"#ffdd44",role:"Guerreiro",  power:"Impacto Sísmico",     s1:"hammer",s2:"settings"},
  lancaChamas: {name:"Lança Chamas",    color:0xcc2200,glow:"#ff6600",role:"Especialista",power:"Chuva de Fogo",      s1:"flame",s2:"mountain"},
  cabecaDura:  {name:"Cabeça Dura",     color:0x3355bb,glow:"#55aaff",role:"Tanque",     power:"Escudo Impenetrável", s1:"bot",s2:"shield"},
  magico:      {name:"Mágico",          color:0x7722aa,glow:"#cc44ff",role:"Conjurador", power:"Esferas de Energia",  s1:"sparkles",s2:"wind"},
} as const;

const expNeed = (l: number) => Math.floor(55*Math.pow(l,1.45));

const RARITIES=[
  {id:"comum",name:"Comum",color:0xcccccc,hex:"#cccccc",w:55,m:1},
  {id:"magico",name:"Mágico",color:0x5599ff,hex:"#5599ff",w:26,m:1.7},
  {id:"raro",name:"Raro",color:0xffcc33,hex:"#ffcc33",w:13,m:2.6},
  {id:"excelente",name:"Excelente",color:0x33ff99,hex:"#33ff99",w:5,m:3.8},
  {id:"lendario",name:"Lendário",color:0xff5599,hex:"#ff5599",w:1,m:6},
];
const WNAMES=["Garra de Plasma","Canhão Iônico","Espinho de Aço","Martelo Quântico","Lâmina de Fogo","Cetro Arcano","Foguete de Combate","Lança Espiral"];
const ANAMES=["Placa de Nanobô","Escudo Biofílico","Casco Reforçado","Armadura Espinhosa","Veste de Chamas","Casaco Temporal","Traje Espacial","Blindagem Verde"];
function rollLoot(lvl: number, bossReward: boolean): Item {
  const pool = bossReward ? RARITIES.slice(2) : RARITIES;
  const tot=pool.reduce((s,r)=>s+r.w,0);let rv=Math.random()*tot;
  const rar=pool.find(r=>{if(rv<r.w)return true;rv-=r.w;return false;})||pool[0];
  const isW=Math.random()<0.5;const base=Math.max(4,Math.floor(lvl*1.8*rar.m));
  const plus=Math.random()<0.3?Math.floor(Math.random()*5)+1:0;const val=base+plus*Math.ceil(base*0.2);
  return{uid:Math.random().toString(36).slice(2),slot:isW?"arma":"armadura",name:(isW?WNAMES:ANAMES)[Math.floor(Math.random()*(isW?WNAMES.length:ANAMES.length))],rarity:rar.id,rarityColor:rar.color,rarityHex:rar.hex,plus,atk:isW?val:0,def:isW?0:val,lvl};
}

function specialBonus(weapon: Item | null) {
  return 2 * (weapon?.atk ?? 0);
}

function specialPower(attack: number, weapon: Item | null) {
  return attack + specialBonus(weapon);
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

type Mission = {
  text: string;
  rew: { exp: number; zen: number };
} & (
  | { type: 'zone'; target: string }
  | { type: 'kill' | 'item' | 'zen'; target: number }
);

const MISSION_LIST: Mission[]=[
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
  const map: Record<string,(()=>THREE.Group)>={espinhoso:buildEspinhoso,senhorTempo:buildSenhorTempo,ostronauti:()=>buildOstronauti().root,martelaca:buildMartelaca,lancaChamas:buildLancaChamas,cabecaDura:buildCabecaDura};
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

function Scene3D({clsId,inputRef,hudRef,overlayRef,sizeRef,qualityRef,plazaMode,progress,onProgress}: {progress: React.MutableRefObject<SavedRun>, onProgress: (run: SavedRun)=>void, plazaMode: boolean, clsId: ClassId, inputRef: React.MutableRefObject<any>, hudRef: React.MutableRefObject<any>, overlayRef: React.MutableRefObject<HTMLCanvasElement|null>, sizeRef: React.MutableRefObject<{w:number,h:number}>, qualityRef: React.MutableRefObject<Quality>}){
  const mountRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const mount=mountRef.current!,W=mount.clientWidth,H=mount.clientHeight;
    sizeRef.current={w:W,h:H};
    const saved=progress.current;
    const sceneKey = plazaMode ? "plaza" : "arena";
    const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.setSize(W,H);
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
    mount.appendChild(renderer.domElement);renderer.domElement.style.display='block';
    const scene=new THREE.Scene();
    scene.fog=new THREE.FogExp2(0xbfeef5,plazaMode?0.0019:0.0078);
    const sky=new THREE.Mesh(new THREE.SphereGeometry(plazaMode?900:200,16,16),new THREE.MeshBasicMaterial({map:plazaMode?coastalSky():makeSkyTex(),toneMapped:!plazaMode,side:THREE.BackSide,fog:false,depthWrite:false}));scene.add(sky);
    const sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:makeGlowSprite('rgb(255,250,220)'),color:0xfff4d8,transparent:true,opacity:0.9,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,toneMapped:false}));sunSprite.scale.set(60,60,1);sunSprite.position.set(60,80,-90);scene.add(sunSprite);
    const camera=new THREE.PerspectiveCamera(56,W/H,0.1,plazaMode?1400:320);
    const hemi=new THREE.HemisphereLight(plazaMode?0xfff4db:0xdcefff,plazaMode?0x78b6af:0x35562a,plazaMode?1.28:1.05);scene.add(hemi);
    const sun=new THREE.DirectionalLight(0xfff2da,plazaMode?1.7:1.35);sun.position.set(30,46,22);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
    const sc=sun.shadow.camera as THREE.OrthographicCamera;const shadowRange=plazaMode?18:32;sc.left=-shadowRange;sc.right=shadowRange;sc.top=shadowRange;sc.bottom=-shadowRange;sc.near=1;sc.far=120;sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.025;
    scene.add(sun,sun.target);
    const world = new THREE.Group();
    scene.add(world);
    const obstacles: {x:number,z:number,r:number}[]=[];
    const waterTexes: THREE.Texture[]=[];
    const canopies: THREE.Mesh[]=[];
    let particles: THREE.Points | undefined;
    if (!plazaMode) {
      const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshLambertMaterial({map:makeGroundTex()}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;world.add(ground);
      const roadMat=new THREE.MeshLambertMaterial({color:0x20242e});
      const rH=new THREE.Mesh(new THREE.PlaneGeometry(160,10),roadMat);rH.rotation.x=-Math.PI/2;rH.position.y=0.01;rH.receiveShadow=true;world.add(rH);
      const rV=new THREE.Mesh(new THREE.PlaneGeometry(10,160),roadMat);rV.rotation.x=-Math.PI/2;rV.position.y=0.01;rV.receiveShadow=true;world.add(rV);
      const neon=GMAT(0x33ff99);
      for(let i=-70;i<=70;i+=9){const a=new THREE.Mesh(B(3.6,0.05,0.4),neon);a.position.set(i,0.045,0);world.add(a);const b=new THREE.Mesh(B(0.4,0.05,3.6),neon);b.position.set(0,0.045,i);world.add(b);}
      for(const z of[-5.2,5.2]){const l=new THREE.Mesh(B(160,0.05,0.16),GMAT(0x55ffbb));l.position.set(0,0.045,z);world.add(l);}
      for(const x_ of[-5.2,5.2]){const l=new THREE.Mesh(B(0.16,0.05,160),GMAT(0x55ffbb));l.position.set(x_,0.045,0);world.add(l);}
      for(let i=0;i<2;i++){const ringP=new THREE.Mesh(new THREE.RingGeometry(8+i*2.2,8.3+i*2.2,48),GMAT(0x33ffaa,{transparent:true,opacity:0.8,side:THREE.DoubleSide}));ringP.rotation.x=-Math.PI/2;ringP.position.y=0.05;world.add(ringP);}
      const towerTex=makeTowerTex();
      const makeTower=(x: number,z: number,h: number)=>{const tt=towerTex.clone();tt.needsUpdate=true;tt.repeat.set(2,Math.round(h/8));const m=new THREE.Mesh(B(6,h,6),new THREE.MeshPhongMaterial({map:tt,shininess:60,specular:new THREE.Color(0x335566),emissive:new THREE.Color(0x0a1a22),emissiveIntensity:0.4}));m.position.set(x,h/2,z);m.castShadow=true;m.receiveShadow=true;world.add(m);
        for(let i=0;i<6;i++){const gr=new THREE.Mesh(SP(0.6+Math.random()*0.6,6,6),LMAT(0x2e8a36));gr.position.set(x+(Math.random()-0.5)*6,Math.random()*h,z+(Math.random()-0.5)*6);gr.castShadow=false;world.add(gr);}
        const cap=new THREE.Mesh(SP(3.2,10,8),LMAT(0x2e7a30,{emissive:0x123e16,emissiveIntensity:0.5}));cap.scale.set(1,0.5,1);cap.position.set(x,h+0.5,z);cap.castShadow=true;world.add(cap);
        const wt=makeWaterTex();const wf=new THREE.Mesh(new THREE.PlaneGeometry(2.2,h*0.8),new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0.6,depthWrite:false}));wf.position.set(x+3.05,h*0.42,z);wf.rotation.y=Math.PI/2;world.add(wf);waterTexes.push(wt);
        obstacles.push({x,z,r:4.2});};
      makeTower(-26,-26,30);makeTower(26,-26,26);makeTower(-26,26,24);makeTower(26,26,28);
      const bCols=[0x3a5262,0x4a4a6a,0x3a6252,0x524a3a,0x3a4a72];
      for(const bx of[-46,-40,40,46])for(const bz of[-46,-40,40,46]){if(Math.random()<0.7){const w=5+Math.random()*4,d=5+Math.random()*4,h=7+Math.random()*16;const bx2=bx+(Math.random()*4-2),bz2=bz+(Math.random()*4-2);const m=new THREE.Mesh(B(w,h,d),LMAT(bCols[Math.floor(Math.random()*5)]));m.position.set(bx2,h/2,bz2);m.castShadow=true;m.receiveShadow=true;world.add(m);for(let i=0;i<3;i++){const gr=new THREE.Mesh(SP(0.5+Math.random()*0.4,6,6),LMAT(0x2e8a36));gr.position.set(bx2+(Math.random()-0.5)*w,Math.random()*h,bz2+(Math.random()-0.5)*d);gr.castShadow=false;world.add(gr);}obstacles.push({x:bx2,z:bz2,r:Math.max(w,d)/2});}}
      const makeSuperTree=(x: number,z: number)=>{const tree=new THREE.Group();const trunk=new THREE.Mesh(CY(0.5,0.95,18,8),LMAT(0x241509));trunk.position.y=9;trunk.castShadow=true;tree.add(trunk);
        const disc=new THREE.Mesh(CY(7.5,5.5,1.1,14),LMAT(0x2e6a1e,{emissive:0x123e14,emissiveIntensity:0.5}));disc.position.y=18;disc.castShadow=true;tree.add(disc);
        for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;const cl=new THREE.Mesh(SP(1.5,8,8),LMAT(0x39a322,{emissive:0x176b1a,emissiveIntensity:0.6}));cl.position.set(Math.cos(a)*5.5,18+Math.sin(a*2)*0.8,Math.sin(a)*5.5);cl.castShadow=true;tree.add(cl);}
        const glowDisc=new THREE.Mesh(CY(7.7,5.7,0.2,14),GMAT(0x44ff88,{transparent:true,opacity:0.25,side:THREE.DoubleSide}));glowDisc.position.y=17.4;tree.add(glowDisc);
        for(let i=0;i<10;i++){const a=(i/10)*Math.PI*2,r=4+Math.random()*2,len=2.5+Math.random()*4;const vine=new THREE.Mesh(CY(0.05,0.03,len,4),LMAT(0x2a7a16));vine.castShadow=false;vine.position.set(Math.cos(a)*r,18-len/2,Math.sin(a)*r);tree.add(vine);}
        tree.position.set(x,0,z);world.add(tree);obstacles.push({x,z,r:2.2});canopies.push(disc as THREE.Mesh);};
      for(const p of[[-44,10],[44,-10],[-10,44],[10,-44],[-40,-40],[40,40],[0,54],[0,-54]])makeSuperTree(p[0],p[1]);
      const makeCrystals=(x: number,z: number,c: number)=>{const cm=GMAT(c,{transparent:true,opacity:0.92});const grp=new THREE.Group();for(let i=0;i<5;i++){const h=1+Math.random()*2.4,r_=0.16+Math.random()*0.2;const cr=new THREE.Mesh(CN(r_,h,6),cm);cr.position.set((Math.random()-0.5)*2,h/2,(Math.random()-0.5)*2);cr.rotation.z=(Math.random()-0.5)*0.35;grp.add(cr);}grp.position.set(x,0,z);world.add(grp);obstacles.push({x,z,r:1.1});};
      for(const p of[[-14,28],[14,-28],[28,14],[-28,-14]])makeCrystals(p[0],p[1],0x55ddff);
      for(const p of[[-44,42],[-52,50]])makeCrystals(p[0],p[1],0x5577ff);
      for(const p of[[44,44],[52,32]])makeCrystals(p[0],p[1],0xff5533);
      for(const p of[[44,-44],[52,-32]])makeCrystals(p[0],p[1],0x33ddff);
      for(const p of[[-44,-44],[-52,-32]])makeCrystals(p[0],p[1],0x88ee44);
      for(let i=0;i<14;i++){const x_=Math.random()*120-60,z_=Math.random()*120-60;if(Math.abs(x_)<7||Math.abs(z_)<7||Math.hypot(x_,z_)<12)continue;const tree=new THREE.Group();const trk=new THREE.Mesh(CY(0.28,0.4,2.6,6),LMAT(0x5a3a1e));trk.position.y=1.3;trk.castShadow=true;tree.add(trk);const lf=new THREE.Mesh(SP(1.6,8,8),LMAT(0x39992e,{emissive:0x123e14,emissiveIntensity:0.3}));lf.position.y=3.3;lf.castShadow=true;tree.add(lf);tree.position.set(x_,0,z_);world.add(tree);obstacles.push({x:x_,z:z_,r:0.7});}
      const N=160,pgeo=new THREE.BufferGeometry(),pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=Math.random()*120-60;pos[i*3+1]=1+Math.random()*16;pos[i*3+2]=Math.random()*120-60;}pgeo.setAttribute('position',new THREE.BufferAttribute(pos,3));particles=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0x99ffcc,size:0.22,transparent:true,opacity:0.6,depthWrite:false,sizeAttenuation:true,toneMapped:false}));world.add(particles);

    }
    if (!plazaMode) {
      const fixed: THREE.Mesh[] = [];
      const swaying = new Set<THREE.Mesh>(canopies);
      world.traverse(part=>{if (part instanceof THREE.Mesh && !swaying.has(part)) fixed.push(part);});
      batchRigidPieces(world,fixed);
    }
    const plaza = plazaMode ? buildLighthousePlaza() : null;
    const adventure = plaza ? buildAdventureWorld() : null;
    if (adventure) scene.add(adventure.root);
    const markers=adventure?buildLairMarkers():null;
    if(markers)scene.add(markers.root);
    let regional=saved.bossProgress.regional;
    const towerScene=adventure?buildTowerQuest():null;
    if(towerScene)scene.add(towerScene.root);
    let tower=saved.world.tower;
    let portRings=saved.world.portRings;
    const portScene=adventure?buildPortQuest():null;
    if(portScene)scene.add(portScene.root);
    const lastPortPosition=new THREE.Vector3();
    let enteredPort=false;
    const near=(point:{x:number;z:number},radius:number)=>player.position.y<2 &&
      Math.hypot(player.position.x-point.x,player.position.z-point.z)<radius;
    const lagoon=plaza ? buildCityLagoon() : null;
    if(lagoon) scene.add(lagoon.root);
    const walkingHeight=(x:number,z:number)=>Math.max(adventure?.floor(x,z)??0,bridgeFloor(x,z));
    let explored = saved.world.explored, portals = saved.world.portals;
    let pin = saved.world.pin, returned = saved.world.returned, nearPortal = -1;
    let gliding = false;
    let plazaStage: PlazaStage = saved.world.stage;
    let talking = false;
    if (plaza) {
      scene.add(plaza.root);
    }
    const astronaut = clsId === 'ostronauti' ? buildOstronauti() : null;
    let jetTime = 0, jetUsed = false, landing = 0;
    const player=astronaut?.root ?? buildPlayerRobot(clsId);const restored = saved.world[sceneKey];
    player.position.set(restored.x, restored.y, restored.z);
    if (!plaza && obstacles.some(o=>Math.hypot(player.position.x-o.x,player.position.z-o.z)<o.r+0.72)) player.position.set(0,0,14);
    player.rotation.y=Math.PI;scene.add(player);
    const eCols=[0xaa5533,0x6644aa,0xaa4422,0x44aa66,0x8866aa,0xcc4422,0x4488cc];
    const enemies: any[]=[];
    const spawnEnemy=()=>{const col=eCols[Math.floor(Math.random()*eCols.length)];const eg=buildSimpleEnemy(col);eg.scale.set(0.92,0.92,0.92);let ex,ez;do{ex=Math.random()*110-55;ez=Math.random()*110-55;}while(Math.hypot(ex-player.position.x,ez-player.position.z)<16);eg.position.set(ex,0,ez);eg.rotation.y=Math.random()*6.28;scene.add(eg);enemies.push({g:eg,hp:65,maxHp:65,alive:true,lastAtk:0,flash:0,wt:0,wa:0,animT:0,bodyMat:eg.userData.bodyMat,parts:eg.userData.parts,lunge:0,exp:24,zen:18,respawnAt:0});};
    if (!plaza) for(let i=0;i<8;i++)spawnEnemy();
    let boss: any=null;const bProj: any[]=[];let teleT=-1,teleX=0,teleZ=0;
    const arenaRing=new THREE.Mesh(new THREE.RingGeometry(14.4,15.2,64),GMAT(0xffcc33,{transparent:true,opacity:0.55,side:THREE.DoubleSide}));arenaRing.rotation.x=-Math.PI/2;arenaRing.position.y=0.06;arenaRing.visible=false;scene.add(arenaRing);
    const bossTele=new THREE.Mesh(new THREE.RingGeometry(2.6,3.2,32),GMAT(0xff3322,{transparent:true,opacity:0,side:THREE.DoubleSide}));bossTele.rotation.x=-Math.PI/2;bossTele.position.y=0.07;bossTele.visible=false;scene.add(bossTele);
    function summonBoss(idx:number,location:{x:number;z:number}){
      const def=BOSSES[idx],bg=def.build();
      bg.position.set(location.x,0,location.z);scene.add(bg);
      arenaRing.position.set(location.x,0.06,location.z);arenaRing.visible=true;
      const hp=plaza?Math.round(def.hp*0.48)+G.level*12:def.hp+G.level*45;
      boss={active:true,idx,location,g:bg,hp,maxHp:hp,phase:1,flash:0,atkTimer:2.4,lastMelee:0,
        headY:bg.userData.headY,accent:def.accent,accentHex:def.accentHex,ud:bg.userData};
      addF(location.x,bg.userData.headY+1.5,location.z,def.name,def.accentHex,true);
    }
    function removeBoss(){
      if(!boss)return;
      scene.remove(boss.g);
      boss.g.traverse((object:THREE.Object3D)=>{
        if(!(object instanceof THREE.Mesh))return;
        object.geometry.dispose();
        for(const material of Array.isArray(object.material)?object.material:[object.material])material.dispose();
      });
      for(const {mesh} of bProj){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}
      bProj.length=0;arenaRing.visible=false;bossTele.visible=false;teleT=-1;boss=null;
    }
    function spawnBProj(b: any){const m=new THREE.Mesh(SP(0.42,8,8),GMAT(b.accent));m.position.set(b.g.position.x,b.headY*0.6,b.g.position.z);const dxp=player.position.x-b.g.position.x,dzp=player.position.z-b.g.position.z,dir=Math.atan2(dxp,dzp)+(Math.random()-0.5)*0.45,sp=11;scene.add(m);bProj.push({mesh:m,vx:Math.sin(dir)*sp,vz:Math.cos(dir)*sp,t:3});}
    function hitBoss(dmg: number){if(!boss||!boss.active)return;const crit=Math.random()<0.15;if(crit)dmg=Math.round(dmg*1.8);boss.hp-=dmg;boss.flash=1;addF(boss.g.position.x,boss.headY,boss.g.position.z,String(dmg),crit?'#ffcc33':'#ffffff',crit);if(boss.phase===1&&boss.hp<=boss.maxHp*0.5){boss.phase=2;addF(boss.g.position.x,boss.headY+1,boss.g.position.z,'FASE 2!',boss.accentHex,true);}if(boss.hp<=0)defeatBoss();}
    function defeatBoss(){
      if(!boss)return;
      const {idx,g,headY}=boss;
      addF(g.position.x,headY,g.position.z,'INSÍGNIA CONQUISTADA!','#ffcc33',true);
      G.exp+=400+idx*220;G.zen+=300+idx*160;
      regional=[...regional,idx];
      defeatedIdx=Math.max(defeatedIdx,idx);
      G.inventory=[...G.inventory,rollLoot(G.level+5,true),rollLoot(G.level+5,true)];
      narrateLumi('Insígnia conquistada! Os equipamentos foram para a mochila.');
      removeBoss();
    }
    const lootDrops: any[]=[];
    const spawnLoot=(x: number,z: number,lvl: number, bossReward=false)=>{if(!bossReward&&Math.random()>0.4)return;const item=rollLoot(lvl,bossReward);const col=item.rarityColor;const mesh=new THREE.Mesh(SP(0.3,10,10),GMAT(col));mesh.position.set(x,0.6,z);const ring2=new THREE.Mesh(new THREE.RingGeometry(0.34,0.4,18),GMAT(col,{transparent:true,opacity:0.5,side:THREE.DoubleSide}));ring2.rotation.x=-Math.PI/2;ring2.position.y=-0.5;mesh.add(ring2);scene.add(mesh);lootDrops.push({id:Math.random().toString(36).slice(2),x,z,item,mesh,bobT:Math.random()*6.28});if(lootDrops.length>14){const old=lootDrops.shift();scene.remove(old.mesh);}};
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.8,1.1,28),GMAT(0x66ccff,{transparent:true,opacity:0.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);let ringT=-1;
    const beam=new THREE.Mesh(CY(0.07,0.07,1,6),GMAT(0x7fd7ff,{transparent:true,opacity:0.9}));beam.visible=false;scene.add(beam);let beamT=-1;


    const extraLevels = saved.level - 1;
    const maxHp = 100 + extraLevels * 18;
    const maxMp = 60 + extraLevels * 8;
    const G: any = {
      hp:maxHp, maxHp, mp:maxMp, maxMp, level:saved.level, exp:saved.xp, zen:saved.coins, atk:16 + extraLevels * 5, def:5,
      kills:saved.missions.kills, items:saved.missions.items, completed:new Set<string>(saved.missions.completed), zoneId:plaza?'centro':getZoneAt(player.position.x,player.position.z).id, missionIdx:saved.missions.currentIdx, visitedZones:new Set(saved.missions.visited),
      inventory:saved.inventory, equipped:{...saved.equipped}, dead:0,
      bossIdx:Math.min(saved.bossProgress.defeatedIdx + 1, BOSSES.length - 1),
    };
    let defeatedIdx = saved.bossProgress.defeatedIdx;

    let lastPositionTime = 0;
    function checkpoint(forcePosition = false) {
      const last = progress.current;
      let point = last.world[sceneKey];
      const at = performance.now();
      const samplePosition = forcePosition || at-lastPositionTime >= 1800;
      if (samplePosition && grounded && !boss?.active && !enemies.some(e=>e.alive && e.g.position.distanceToSquared(player.position)<36)) {
        lastPositionTime = at;
        if (Math.abs(player.position.x-point.x)+Math.abs(player.position.y-point.y)+Math.abs(player.position.z-point.z)>0.12) {
          point = {x:player.position.x,y:player.position.y,z:player.position.z};
        }
      }
      const m = last.missions;
      const zone = plaza ? last.currentZone : G.zoneId;
      if (last.world.portRings === portRings && last.world.tower === tower && last.world.explored === explored && last.world.portals === portals && last.world.pin === pin && last.world.returned === returned && last.world.scene === sceneKey && last.world.stage === plazaStage && last.world[sceneKey] === point &&
          m.kills === G.kills && m.items === G.items && m.currentIdx === G.missionIdx && m.visited.length === G.visitedZones.size &&
          last.currentZone === zone && G.level === last.level && G.exp === last.xp && G.zen === last.coins &&
          G.inventory === last.inventory && G.equipped.arma === last.equipped.arma &&
          G.equipped.armadura === last.equipped.armadura && defeatedIdx === last.bossProgress.defeatedIdx && regional===last.bossProgress.regional) return;
      const run: SavedRun = {
        level:G.level, xp:G.exp, coins:G.zen, inventory:G.inventory, equipped:{...G.equipped},
        bossProgress:{defeatedIdx,regional},currentZone:zone, missions:{...m,completed:[...G.completed],currentIdx:G.missionIdx,kills:G.kills,items:G.items,visited:[...G.visitedZones]},
        world:{...last.world,portRings,tower,explored,portals,pin,returned,scene:sceneKey,stage:plazaStage,[sceneKey]:point},
      };
      progress.current = run;
      onProgress(run);
    }
    const floaters: any[]=[];const cds={s1:0,s2:0};
    let punchAnimation = 0;
    let punchSide = 1;
    let cameraYaw=0,viewYaw=0,followDelay=0,needsFollow=false,focusBlend=0,pitch=0.3,vy=0,grounded=true,animT=0,frameN=0;
    const clock={elapsedTime:0},tmp=new THREE.Vector3(),camDesired=new THREE.Vector3(),camLook=new THREE.Vector3(),camAnchor=player.position.clone(),focusPosition=new THREE.Vector3(),focusTarget=new THREE.Vector3();
    const lerpA=(a: number,b: number,t: number)=>{let d=((b-a+Math.PI)%(Math.PI*2))-Math.PI;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;};
    const addF=(wx: number,wy: number,wz: number,txt: string,col: string,crit: boolean)=>{floaters.push({wx,wy,wz,born:clock.elapsedTime,text:txt,color:col,crit});if(floaters.length>28)floaters.shift();};
    const pFwd=()=>({x:Math.sin(player.rotation.y),z:Math.cos(player.rotation.y)});
    const curMission=()=>MISSION_LIST[G.missionIdx%MISSION_LIST.length];
    const checkMission=()=>{const m=curMission();let done=false;if(m.type==='kill'&&G.kills>=m.target)done=true;if(m.type==='item'&&G.items>=m.target)done=true;if(m.type==='zone'&&G.visitedZones.has(m.target))done=true;if(m.type==='zen'&&G.zen>=m.target)done=true;if(done){G.exp+=m.rew.exp;G.zen+=m.rew.zen;addF(player.position.x,3.5,player.position.z,'MISSÃO! +'+m.rew.zen+' Zen','#ffcc33',true);G.completed.add('arena-'+(G.missionIdx%MISSION_LIST.length));G.missionIdx++;G.kills=0;G.items=0;}};
    function hitEnemy(e: any,dmg: number){const crit=Math.random()<0.15;if(crit)dmg=Math.round(dmg*1.8);e.hp-=dmg;e.flash=1;addF(e.g.position.x,2.9,e.g.position.z,String(dmg),crit?'#ffcc33':'#ffffff',crit);if(e.hp<=0){e.alive=false;e.g.visible=false;e.respawnAt=clock.elapsedTime+3+Math.random()*2;G.exp+=e.exp;G.zen+=e.zen;G.kills++;addF(e.g.position.x,3.1,e.g.position.z,'+'+e.exp+' XP','#33ff99',false);spawnLoot(e.g.position.x,e.g.position.z,G.level);checkMission();}}
    function doBasic(){punchSide *= -1; punchAnimation = 0.22;const f=pFwd();for(const e of enemies){if(!e.alive)continue;const dx=e.g.position.x-player.position.x,dz=e.g.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<3.1){const dot=(dx/d)*f.x+(dz/d)*f.z;if(dot>0.15||d<1.6){const at=G.atk+(G.equipped.arma?.atk||0);hitEnemy(e,Math.round(at*(0.88+Math.random()*0.3)));}}}if(boss&&boss.active){const dx=boss.g.position.x-player.position.x,dz=boss.g.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<5){const at=G.atk+(G.equipped.arma?.atk||0);hitBoss(Math.round(at*(0.88+Math.random()*0.3)));}}}
    function doSkill1(){if(cds.s1>0)return;if(G.mp<12){addF(player.position.x,2.6,player.position.z,'MP!','#5599ff',false);return;}cds.s1=1.5;G.mp-=12;const f=pFwd();let best: any=null,bestD=17;for(const e of enemies){if(!e.alive)continue;const dx=e.g.position.x-player.position.x,dz=e.g.position.z-player.position.z,d=Math.hypot(dx,dz),dot=d>0?(dx/d)*f.x+(dz/d)*f.z:1;if(dot>0.15&&d<bestD){best=e;bestD=d;}}if(best){beam.visible=true;beamT=clock.elapsedTime;beam.position.set((player.position.x+best.g.position.x)/2,1.6,(player.position.z+best.g.position.z)/2);const ln=Math.hypot(best.g.position.x-player.position.x,best.g.position.z-player.position.z);beam.scale.set(1,ln,1);beam.lookAt(best.g.position.x,1.6,best.g.position.z);beam.rotateX(Math.PI/2);const at=specialPower(G.atk, G.equipped.arma);hitEnemy(best,Math.round(at*2.4*(0.9+Math.random()*0.25)));}if(boss&&boss.active){const dx=boss.g.position.x-player.position.x,dz=boss.g.position.z-player.position.z,d=Math.hypot(dx,dz),f2=pFwd(),dot=d>0?(dx/d)*f2.x+(dz/d)*f2.z:1;if(dot>0&&d<18){beam.visible=true;beamT=clock.elapsedTime;beam.position.set((player.position.x+boss.g.position.x)/2,1.6,(player.position.z+boss.g.position.z)/2);beam.scale.set(1,d,1);beam.lookAt(boss.g.position.x,1.6,boss.g.position.z);beam.rotateX(Math.PI/2);const at=specialPower(G.atk, G.equipped.arma);hitBoss(Math.round(at*2.4*(0.9+Math.random()*0.25)));}}}
    function doSkill2(){if(cds.s2>0)return;if(G.mp<24){addF(player.position.x,2.6,player.position.z,'MP!','#5599ff',false);return;}cds.s2=4.2;G.mp-=24;ring.position.set(player.position.x,0.1,player.position.z);ring.visible=true;ringT=clock.elapsedTime;const at=specialPower(G.atk, G.equipped.arma);for(const e of enemies){if(!e.alive)continue;const d=Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z);if(d<7)hitEnemy(e,Math.round(at*1.75*(0.88+Math.random()*0.25)));}if(boss&&boss.active){const d=Math.hypot(boss.g.position.x-player.position.x,boss.g.position.z-player.position.z);if(d<7)hitBoss(Math.round(at*1.75*(0.88+Math.random()*0.25)));}}

    const octx=overlayRef.current!.getContext('2d')!;
    const dpr=Math.min(window.devicePixelRatio,2);
    const sizeOverlay=()=>{const o=overlayRef.current!;o.width=sizeRef.current.w*dpr;o.height=sizeRef.current.h*dpr;o.style.width=sizeRef.current.w+'px';o.style.height=sizeRef.current.h+'px';octx.setTransform(dpr,0,0,dpr,0,0);};
    sizeOverlay();
    function drawOverlay(now: number){
      const Wp=sizeRef.current.w,Hp=sizeRef.current.h;octx.clearRect(0,0,Wp,Hp);
      for(const e of enemies){if(!e.alive)continue;tmp.set(e.g.position.x,3.4,e.g.position.z).project(camera);if(tmp.z>1)continue;const dpx=Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z);if(dpx>44)continue;const sx=(tmp.x*.5+.5)*Wp,sy=(-tmp.y*.5+.5)*Hp,bw=44,pct=Math.max(0,e.hp/e.maxHp);octx.fillStyle='rgba(0,0,0,0.55)';octx.fillRect(sx-bw/2-1,sy-4,bw+2,7);octx.fillStyle='#ff4444';octx.fillRect(sx-bw/2,sy-3,bw*pct,5);}
      octx.textAlign='center';octx.textBaseline='middle';
      for(const f of floaters){const age=now-f.born;if(age>0.95)continue;tmp.set(f.wx,f.wy,f.wz).project(camera);if(tmp.z>1)continue;const sx=(tmp.x*.5+.5)*Wp,sy=(-tmp.y*.5+.5)*Hp-age*48,op=1-age/0.95;octx.globalAlpha=op;octx.font=(f.crit?'900 24px':'900 16px')+" 'Segoe UI',sans-serif";octx.fillStyle='rgba(0,0,0,0.8)';octx.fillText((f.crit?'+':'')+f.text,sx+1,sy+1);octx.fillStyle=f.color;octx.fillText((f.crit?'+':'')+f.text,sx,sy);}
      octx.globalAlpha=1;
      if (!plaza && !(boss&&boss.active) && Hp>=320){
        const ms=72,mx=Wp-ms-8,my=48;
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
      }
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
    const display = controlRenderer(renderer,sun,particles);
    const debug = new URLSearchParams(location.search).get('debug') === '1';
    let previousFrame = 0, batteryTarget = 0, reportAt = 0;
    let debugReport = '';
    const loop=(timestamp: number)=>{
      raf=requestAnimationFrame(loop);
      if (document.hidden) return;
      const mode = qualityRef.current;
      display.configure(mode);
      if (mode === 'battery') {
        if (timestamp < batteryTarget - 1) return;
        batteryTarget = Math.max(timestamp, batteryTarget) + 1000/30;
      } else batteryTarget = 0;
      const ms = previousFrame ? timestamp - previousFrame : 0;
      previousFrame = timestamp;
      display.sample(ms);
      const dt=Math.min(ms/1000,0.05);
      clock.elapsedTime += dt;
      frameN++;
      const now=clock.elapsedTime,inp=inputRef.current,keys=inp.keys;
      const exploring = !!adventure && plazaStage === 'lit';
      if (exploring && inp.pinRequest !== null) {pin=inp.pinRequest;inp.pinRequest=null;}
      if(exploring && grounded && inp.towerAction) {
        const action:'guide'|'chest'=inp.towerAction;
        if(near(quest[action],2.55)){
          const result=actAtTower(tower,action);
          tower=result.progress;
          G.zen+=result.coins;
          if(result.coins) {
            addF(player.position.x,player.position.y+2.8,player.position.z,'+'+result.coins+' moedas','#ffdb72',true);
            pin=port.region;
            narrateLumi('Você ganhou '+result.coins+' moedas! O Porto Espacial está marcado no mapa.');
          }
          checkpoint(true);
        }
      }
      inp.towerAction=null;
      if (inp.mapOpen || inp.readingTower || inp.readingJournal) {checkpoint();return;}
      if (inp.travel) {
        inp.travel=false;
        const from=portalAt(player.position.x,player.position.z);
        const to=from===4 || (pin!==from && portals.includes(pin)) ? pin : 4;
        if (exploring && grounded && from>=0 && to!==from && portals.includes(from) && portals.includes(to)) {
          const target=portalPoint(to);
          adventure!.update(target.x,target.z);
          player.position.set(target.x,adventure!.floor(target.x,target.z),target.z);
          camAnchor.copy(player.position); vy=0;jetTime=0;gliding=false;
          lastPositionTime=-Infinity;
        }
      }
      if(inp.equipItem){const it=G.inventory.find((x: any)=>x.uid===inp.equipItem);if(it){const old=G.equipped[it.slot];G.equipped[it.slot]=it;G.inventory=G.inventory.filter((x: any)=>x.uid!==it.uid);if(old)G.inventory = [...G.inventory, old];addF(player.position.x,3,player.position.z,'Equipado!','#33ff99',false);}inp.equipItem=null;}
      if(inp.sellItem){const it=G.inventory.find((x: any)=>x.uid===inp.sellItem);if(it){const val=Math.floor((it.atk+it.def)*6*(1+(it.plus||0)));G.zen+=val;G.inventory=G.inventory.filter((x: any)=>x.uid!==it.uid);addF(player.position.x,2.8,player.position.z,'+'+val+' Zen','#ffcc33',false);}inp.sellItem=null;}
      if(exploring){
        const {x,z}=player.position;
        if(boss&&Math.hypot(x-boss.location.x,z-boss.location.z)>retreatRadius)removeBoss();
        const encounter=regionalEncounter(x,z,regional);
        if(!boss&&encounter>=0)summonBoss(encounter,lairs[encounter]);
        markers?.update(x,z,true);
      }else{
        markers?.update(0,0,false);
      }
      const punches = inp.punches;
      inp.punches = 0;
      if (!plaza || boss) for (let punch = 0; punch < punches; punch++) doBasic();
      if((!plaza || boss)&&(inp.skill1||keys['k'])){inp.skill1=false;doSkill1();}
      if((!plaza || boss)&&(inp.skill2||keys['l'])){inp.skill2=false;doSkill2();}
      punchAnimation=Math.max(0,punchAnimation-dt);cds.s1=Math.max(0,cds.s1-dt);cds.s2=Math.max(0,cds.s2-dt);
      G.mp=Math.min(G.maxMp,G.mp+G.maxMp*0.07*dt);G.hp=Math.min(G.maxHp,G.hp+G.maxHp*0.012*dt);
      if (plaza) {
        const near = Math.hypot(player.position.x - plaza.npc.x, player.position.z - plaza.npc.z) < 2.7;
        if (inp.interact && near && grounded && (plazaStage === 'arrival' || plazaStage === 'return')) talking = true;
        if (inp.continueDialogue && talking) {
          plazaStage = plazaStage === 'arrival' ? 'cell' : 'lit';
          talking = false;
        }
        inp.interact = false;
        inp.continueDialogue = false;
      }
      let mx2=inp.mx,my2=inp.my;if(keys['w'])my2=-1;if(keys['s'])my2=1;if(keys['a'])mx2=-1;if(keys['d'])mx2=1;
      const celebrating = plazaMode && plazaStage === 'lit' && !inp.dismissedCelebration;
      if (talking || celebrating || inp.mapOpen) {
        mx2 = my2 = 0;
        inp.jump = false;
      }
      const activeSteering = Math.hypot(mx2, my2) > 0.10;
      const orbitDelta = ((keys.arrowleft ? 1 : 0) - (keys.arrowright ? 1 : 0)) * 1.6 * dt - inp.lookDX * 0.005;
      if (inp.looking || orbitDelta) {
        cameraYaw += orbitDelta;
        followDelay = 0.85;
        needsFollow = false;
      } else {
        followDelay = Math.max(0, followDelay - dt);
      }
      if (activeSteering) {
        // Keep the view steady while the stick is held, including during a U-turn.
        if (needsFollow) cameraYaw = viewYaw;
        needsFollow = true;
      } else if (needsFollow && followDelay === 0 && !talking && !celebrating) {
        cameraYaw = viewYaw + THREE.MathUtils.euclideanModulo(player.rotation.y + 2 * Math.PI - viewYaw, 2 * Math.PI) - Math.PI;
      }
      viewYaw = lerpA(viewYaw, cameraYaw, 1 - Math.exp(-dt * 9));
      pitch += ((keys.arrowup ? 1 : 0) - (keys.arrowdown ? 1 : 0)) * 1.1 * dt - inp.lookDY * 0.005;
      inp.lookDX = inp.lookDY = 0;
      pitch = Math.max(0.06, Math.min(0.92, pitch));
      const up=-my2,ri=mx2,fwd={x:-Math.sin(viewYaw),z:-Math.cos(viewYaw)},rgt={x:Math.cos(viewYaw),z:-Math.sin(viewYaw)};
      let dx=fwd.x*up+rgt.x*ri,dz=fwd.z*up+rgt.z*ri;const len=Math.hypot(dx,dz),moving=activeSteering;
      const running = keys['shift'] || (astronaut !== null && Math.hypot(inp.mx, inp.my) > 0.84);
      const movementSpeed = gliding ? 14 : astronaut && !running ? 6.4 * THREE.MathUtils.clamp(len, 0, 1) : running ? 10 : 6.4;
      if (moving) {
        dx /= len;
        dz /= len;
        player.rotation.y = lerpA(player.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-dt * 19));
      }
      const moveX = moving ? dx * movementSpeed * dt : 0;
      const moveZ = moving ? dz * movementSpeed * dt : 0;
      if (inp.jump) {
        inp.jump = false;
        if (grounded) {
          vy = 8.4;
          grounded = false;
        } else if (astronaut && !jetUsed) {
          jetUsed = true;
          jetTime = 0.55;
          vy = Math.max(vy, 5.2);
        } else if (exploring) {gliding=!gliding;inp.cancelGlide=!gliding;jetTime=0;}
      }
      const thrust = jetTime > 0;
      jetTime = Math.max(0, jetTime - dt);
      landing = Math.max(0, landing - dt * 4.5);
      vy = thrust ? Math.min(8, vy + 11 * dt) : vy - 22 * dt;
      if (exploring && jetUsed && jetTime===0 && vy<0 && !inp.cancelGlide) gliding=true;
      if (gliding) vy=Math.max(vy,-1.9);
      const wasGrounded = grounded;
      if (plaza) {
        adventure!.update(player.position.x,player.position.z);
        lastPortPosition.copy(player.position);
        const steps=Math.max(1,Math.ceil(dt*60));
        let contact: ReturnType<typeof moveInPlaza> = 'air';
        for(let i=0;i<steps;i++) {
          contact=moveInPlaza(player.position,moveX/steps,vy*dt/steps,moveZ/steps,plaza.solids,
            exploring?walkingHeight:undefined,exploring?adventure!.solids:undefined);
        }
        if (exploring) {
          const region=String(regionAt(player.position.x,player.position.z));
          if(!explored.includes(region)) explored=[...explored,region];
          nearPortal=portalAt(player.position.x,player.position.z);
          if(contact!=='floor' || Math.abs(player.position.y-adventure!.floor(player.position.x,player.position.z))>2) nearPortal=-1;
          if(nearPortal>=0 && !portals.includes(nearPortal)) {
            portals=[...portals,nearPortal];
            addF(player.position.x,player.position.y+3.2,player.position.z,'Portal aceso!', '#ffdb72',true);
            if(nearPortal===1) {
              pin=4;
              narrateLumi('Você encontrou a Torre do Tempo! Toque no portal para voltar à cidade.');
            }
            lastPositionTime=-Infinity;
          }
          if(nearPortal===4 && portals.includes(1) && !returned) {returned=true;lastPositionTime=-Infinity;}
        }
        grounded = contact === 'floor';
        if (contact !== 'air') vy = 0;
      } else {
        player.position.x += moveX;
        player.position.z += moveZ;
        player.position.y += vy * dt;
        grounded = player.position.y <= 0;
        if (grounded) {
          player.position.y = 0;
          vy = 0;
        }
      }
      if (grounded) {
        if (!wasGrounded) landing = 1;
        jetUsed = false; gliding=false;inp.cancelGlide=false;
        jetTime = 0;
      }
      if (plaza) {
        if (plazaStage === 'cell' && Math.hypot(player.position.x - plaza.cell.position.x, player.position.z - plaza.cell.position.z) < 1.3
          && Math.abs(player.position.y + 0.95 - plaza.cell.position.y) < 0.85) plazaStage = 'return';
        if(exploring && tower.stage==='collect'){
          const gear=quest.gears.findIndex((point,i)=>!tower.gears.includes(i)&&near(point,1.4));
          if(gear>=0){
            tower=collectGear(tower,gear);
            addF(player.position.x,2.5,player.position.z,tower.gears.length+'/'+quest.gears.length,'#ffdb72',true);
            if(tower.stage==='turnIn')narrateLumi('Três engrenagens! Volte para o Tico.');
          }
        }
        const atPort=exploring&&regionAt(player.position.x,player.position.z)===port.region&&tower.stage==='done';
        if(atPort&&!enteredPort&&portRings===0)narrateLumi(port.instructions);
        enteredPort=atPort;
        const ring=port.rings[portRings];
        if(atPort&&jetUsed&&ring&&crossesFlightRing(lastPortPosition,player.position,ring)){
          portRings++;
          addF(ring.x,ring.y+1.2,ring.z,portRings+'/'+port.rings.length,'#44f7c5',true);
          if(portRings===port.rings.length){
            G.zen+=port.reward;
            narrateLumi('Pista acesa! Você ganhou '+port.reward+' moedas.');
          }else{
            narrateLumi('Anel aceso! Pouse para recarregar o jato.');
          }
        }
        portScene?.update(portRings,now,atPort);
        towerScene?.update(tower,now,exploring&&regionAt(player.position.x,player.position.z)===1);
        lagoon?.update(now);
        adventure?.animate(now);
        plaza.update(now, plazaStage);
      } else {
        player.position.x=Math.max(-70,Math.min(70,player.position.x));player.position.z=Math.max(-70,Math.min(70,player.position.z));
        for(const o of obstacles){const ox=player.position.x-o.x,oz=player.position.z-o.z,d=Math.hypot(ox,oz),min=o.r+0.72;if(d<min&&d>0.001){player.position.x+=ox/d*(min-d);player.position.z+=oz/d*(min-d);}}
      }
      const cz=getZoneAt(player.position.x,player.position.z);
      if(!plaza && cz.id!==G.zoneId){G.zoneId=cz.id;G.visitedZones.add(cz.id);addF(player.position.x,3.4,player.position.z,cz.name,cz.color,false);(scene.fog as THREE.FogExp2).color.setHex(cz.fog);hemi.color.setHex(cz.amb);checkMission();}
      animT+=dt*(moving?1:0);const sw=Math.sin(animT*11)*(moving?0.6:0),pp=player.userData.parts;
      if (astronaut) {
        const speed = moving ? movementSpeed / 10 : 0;
        const gesture = punchAnimation > 0 ? punchSide * (punchAnimation / 0.22) : Math.max(0, (cds.s1 - 1.15) / 0.35);
        astronaut.animate(dt, now, speed, grounded, thrust, vy > 0, landing, gesture, gliding);
      }
      if(pp){pp.legL.rotation.x=sw;pp.legR.rotation.x=-sw;pp.armL.rotation.x=-sw*0.8-(punchSide<0?punchAnimation*6:0);pp.armR.rotation.x=sw*0.8-(punchSide>0?punchAnimation*6:0);}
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
        const lx=b.g.position.x-b.location.x,lz=b.g.position.z-b.location.z;
        const ar=Math.hypot(lx,lz);
        if(ar>13){b.g.position.x=b.location.x+lx*13/ar;b.g.position.z=b.location.z+lz*13/ar;}
        if(ud.wingsL){ud.wingsL.rotation.z=0.5+Math.sin(now*4)*0.45;ud.wingsR.rotation.z=-0.5-Math.sin(now*4)*0.45;}
        if(ud.hover)b.g.position.y=0.4+Math.sin(now*1.5)*0.4;
        if(ud.clockHands){ud.clockHands[0].rotation.z-=dt*1.4;ud.clockHands[1].rotation.z-=dt*0.5;}
        if(ud.crown)ud.crown.rotation.y+=dt*1.0;
        if(ud.core)ud.core.scale.setScalar(1+Math.sin(now*6)*0.14);
        if(dp<4.5&&now-b.lastMelee>1.4){b.lastMelee=now;const df=G.def+(G.equipped.armadura?.def||0);const dmg=Math.max(3,Math.round(14+b.idx*4-df*0.4));G.hp-=dmg;addF(player.position.x,2.4,player.position.z,String(dmg),'#ff5555',false);}
        b.atkTimer-=dt;if(b.atkTimer<=0){b.atkTimer=(b.phase===2?1.7:2.7);if(Math.random()<0.5){teleX=player.position.x;teleZ=player.position.z;teleT=now;bossTele.position.set(teleX,0.07,teleZ);bossTele.visible=true;}else{const shots=b.phase===2?3:1;for(let s=0;s<shots;s++)spawnBProj(b);}}}
      if(teleT>=0){const t=(now-teleT)/0.8;(bossTele.material as THREE.MeshBasicMaterial).opacity=0.75*(0.4+0.6*Math.sin(t*Math.PI*4)*(t<0.9?1:0));if(t>=1){bossTele.visible=false;teleT=-1;const pd=Math.hypot(player.position.x-teleX,player.position.z-teleZ);if(pd<3.4){const df=G.def+(G.equipped.armadura?.def||0),bi=boss?boss.idx:0,dmg=Math.max(6,Math.round(28+bi*6-df*0.5));G.hp-=dmg;addF(player.position.x,2.6,player.position.z,String(dmg),'#ff3322',true);}ring.position.set(teleX,0.1,teleZ);ring.visible=true;ringT=now;}}
      for(let i=bProj.length-1;i>=0;i--){const p=bProj[i];p.mesh.position.x+=p.vx*dt;p.mesh.position.z+=p.vz*dt;p.t-=dt;const pdd=Math.hypot(player.position.x-p.mesh.position.x,player.position.z-p.mesh.position.z);if(pdd<1.5){const df=G.def+(G.equipped.armadura?.def||0),bi=boss?boss.idx:0,dmg=Math.max(3,Math.round(15+bi*4-df*0.4));G.hp-=dmg;addF(player.position.x,2.5,player.position.z,String(dmg),'#ff6622',false);scene.remove(p.mesh);bProj.splice(i,1);}else if(p.t<=0){scene.remove(p.mesh);bProj.splice(i,1);}}
      for(let i=lootDrops.length-1;i>=0;i--){const ld=lootDrops[i];ld.bobT+=dt*2;ld.mesh.position.y=0.55+Math.sin(ld.bobT)*0.15;ld.mesh.rotation.y+=dt*1.4;const pd=Math.hypot(player.position.x-ld.x,player.position.z-ld.z);if (pd < 1.8 && G.inventory.length < 24) {
        scene.remove(ld.mesh);
        lootDrops.splice(i,1);
        const item: Item = ld.item;
        const equipped: Item | null = G.equipped[item.slot];
        const attack = item.slot === 'arma';
        if (!equipped || (attack ? item.atk > equipped.atk : item.def > equipped.def)) {
          if (equipped) G.inventory = [...G.inventory, equipped];
          G.equipped[item.slot] = item;
        } else {
          G.inventory = [...G.inventory, item];
        }
        G.items++;
        const bonus = attack ? `+${specialBonus(item)} Especial` : `+${item.def} Defesa`;
        addF(ld.x, 1.8, ld.z, item.name, item.rarityHex, false);
        addF(ld.x, 2.55, ld.z, bonus, item.rarityHex, true);
        checkMission();
      }}
      if(ringT>=0){const t=(now-ringT)/0.42;if(t>=1){ring.visible=false;ringT=-1;}else{ring.scale.setScalar(1+t*5.8);(ring.material as THREE.MeshBasicMaterial).opacity=0.85*(1-t);}}
      if(beamT>=0){const t=(now-beamT)/0.14;if(t>=1){beam.visible=false;beamT=-1;}else (beam.material as THREE.MeshBasicMaterial).opacity=0.9*(1-t);}
      if(G.hp<=0&&G.dead===0)G.dead=1;
      if(G.dead===1){G.dead=0;G.hp=Math.floor(G.maxHp*0.6);G.mp=Math.floor(G.maxMp*0.5);const safe=progress.current.world[sceneKey];if(boss?.active){const {x,z}=boss.location;removeBoss();player.position.set(x,0,z+retreatRadius+3);camAnchor.copy(player.position);lastPositionTime=-Infinity;}else player.position.set(safe.x,safe.y,safe.z);vy=0;addF(player.position.x,3,player.position.z,'RENASCEU','#ff5555',true);}
      for(const wt of waterTexes)wt.offset.y=(wt.offset.y-dt*0.9)%1;
      if (particles) {
        particles.rotation.y += dt * 0.015;
        particles.position.y = Math.sin(now * 0.3) * 0.4;
      }
      for(const c of canopies)c.rotation.y+=dt*0.03;
      sky.position.copy(camera.position);
      camAnchor.lerp(player.position, 1 - Math.exp(-dt * 11));
      const camDist = 8.5;
      camDesired.set(
        camAnchor.x + Math.sin(viewYaw) * Math.cos(pitch) * camDist,
        camAnchor.y + 2 + Math.sin(pitch) * camDist,
        camAnchor.z + Math.cos(viewYaw) * Math.cos(pitch) * camDist,
      );
      camLook.copy(camAnchor);
      camLook.y += 2.1;
      focusBlend = THREE.MathUtils.lerp(focusBlend, talking || celebrating ? 1 : 0, 1 - Math.exp(-dt * 6));
      if (plaza && focusBlend > 0.001) {
        if (celebrating) {
          focusPosition.set(6.8, 5.0, 3.8);
          focusTarget.set(0, 3.7, -8.7);
        } else if (talking) {
          focusPosition.set(plaza.npc.x + 2.7, 2.6, plaza.npc.z + 4.3);
          focusTarget.set(plaza.npc.x, 1.4, plaza.npc.z);
        }
        camDesired.lerp(focusPosition, focusBlend);
        camLook.lerp(focusTarget, focusBlend);
      }
      if (adventure && plaza && !talking && !celebrating) {
        // Shorten the camera arm at terrain or solid scenery, including the tower walls.
        const vx=camDesired.x-camLook.x,vyCam=camDesired.y-camLook.y,vz=camDesired.z-camLook.z;
        for(let step=1;step<=16;step++) {
          const t=step/16,x=camLook.x+vx*t,y=camLook.y+vyCam*t,z=camLook.z+vz*t;
          const clips=adventure.floor(x,z)+0.22>y || [plaza.solids,adventure.solids].some(group=>
            group.some(o=>y>o.bottom-0.15 && y<o.top+0.15 && (x-o.x)**2+(z-o.z)**2<(o.radius+0.22)**2));
          if (clips) {camDesired.lerpVectors(camLook,camDesired,Math.max(0.06,(step-1)/16));break;}
        }
      }
      camera.position.copy(camDesired);
      camera.lookAt(camLook);
      sun.target.position.copy(player.position);sun.position.set(player.position.x+30,46,player.position.z+22);
      while (G.exp >= expNeed(G.level)) {
        G.exp -= expNeed(G.level);
        G.level++;
        G.maxHp += 18;
        G.maxMp += 8;
        G.atk += 5;
        G.hp = G.maxHp;
        G.mp = G.maxMp;
        addF(player.position.x,3.2,player.position.z,'Nível '+G.level,'#ffcc33',true);
      }
      checkpoint();
      renderer.render(scene,camera);
      if (debug && timestamp>=reportAt) {
        debugReport=display.report(exploring?regionNames[regionAt(player.position.x,player.position.z)]:plaza?'Praça do Farol':cz.name);
        reportAt=timestamp+700;
      }
      drawOverlay(now);
      if(frameN%6===0){const m=curMission();let mp_=0;if(m.type==='kill')mp_=Math.min(G.kills,m.target);else if(m.type==='item')mp_=Math.min(G.items,m.target);else if(m.type==='zone')mp_=G.visitedZones.has(m.target)?1:0;else if(m.type==='zen')mp_=Math.min(G.zen,m.target);
        hudRef.current={debugReport,hp:G.hp,maxHp:G.maxHp,mp:G.mp,maxMp:G.maxMp,level:G.level,exp:G.exp,expNeed:expNeed(G.level),zen:progress.current.coins,zoneName:cz.name,zoneColor:cz.color,mission:{text:m.text,progress:mp_,target:m.type==='zone'?1:m.target},cds:{...cds},ready:{s1:G.mp>=12,s2:G.mp>=24},inventory:[...G.inventory],equipped:{...G.equipped},bossActive:!!(boss&&boss.active),bossIdx:G.bossIdx};}
      if (plaza && hudRef.current) {
        hudRef.current.plaza = {
          stage: plazaStage, x:player.position.x,z:player.position.z,regionalGuide:exploring&&grounded?regionalGuides.findIndex(guide=>near(guide,2.5)):-1,nearPortal,nearGuide:exploring&&grounded&&near(quest.guide,2.55),nearChest:exploring&&grounded&&near(quest.chest,2.55),gliding,airborne:!grounded,fuel:jetUsed?jetTime/0.55:1,
          talking,
          canTalk: grounded && Math.hypot(player.position.x - plaza.npc.x, player.position.z - plaza.npc.z) < 2.7,
        };
      }
      while(floaters.length&&now-floaters[0].born>0.95)floaters.shift();
    };
    raf=requestAnimationFrame(loop);
    const pause = () => {
      checkpoint(true);
      Object.assign(inputRef.current,{keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:false,
        punches:0,jump:false,skill1:false,skill2:false,interact:false,continueDialogue:false});
      previousFrame=0; batteryTarget=0; display.reset();
      if (canNarrate()) window.speechSynthesis.cancel();
    };
    const visibility = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('pagehide',pause);
    const onResize=()=>{const w=mount.clientWidth,h=mount.clientHeight;sizeRef.current={w,h};camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);sizeOverlay();};
    window.addEventListener('resize',onResize);
    return()=>{cancelAnimationFrame(raf);checkpoint(true);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pause);window.removeEventListener('resize',onResize);if(adventure){scene.remove(adventure.root);adventure.dispose();}renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose();if((o as THREE.Mesh).geometry)(o as THREE.Mesh).geometry?.dispose?.();if((o as THREE.Mesh).material){const mm=(o as THREE.Mesh).material;(Array.isArray(mm)?mm:[mm]).forEach((x: any)=>{x.map?.dispose?.();x.dispose?.();})}});if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);};
  },[clsId,inputRef,hudRef,overlayRef,sizeRef,qualityRef,plazaMode,progress,onProgress]);
  return <div ref={mountRef} style={{position:'absolute',inset:0}}/>;
}

function Controls({inputRef,hud,clsId,plazaMode}: {plazaMode: boolean, inputRef: React.MutableRefObject<any>, hud: any, clsId: ClassId}){
  const baseRef=useRef<HTMLDivElement>(null);const[knob,setKnob]=useState({x:0,y:0});const joyId=useRef<number|null>(null);
  const jS=(e: React.PointerEvent)=>{if(joyId.current!==null)return;(e.currentTarget as Element).setPointerCapture(e.pointerId);joyId.current=e.pointerId;jM(e);};
  const jM=(e: React.PointerEvent)=>{if(joyId.current!==e.pointerId)return;const r=baseRef.current!.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=r.width/2,d=Math.hypot(dx,dy);if(d>max){dx=dx/d*max;dy=dy/d*max;}setKnob({x:dx,y:dy});inputRef.current.mx=dx/max;inputRef.current.my=dy/max;};
  const jE=(e: React.PointerEvent)=>{if(joyId.current!==e.pointerId)return;joyId.current=null;setKnob({x:0,y:0});inputRef.current.mx=0;inputRef.current.my=0;};
  const lkId=useRef<number|null>(null),lkLast=useRef({x:0,y:0});
  const lS=(e: React.PointerEvent)=>{if(lkId.current!==null)return;inputRef.current.looking=true;(e.currentTarget as Element).setPointerCapture(e.pointerId);lkId.current=e.pointerId;lkLast.current={x:e.clientX,y:e.clientY};};
  const lM=(e: React.PointerEvent)=>{if(lkId.current!==e.pointerId)return;inputRef.current.lookDX+=e.clientX-lkLast.current.x;inputRef.current.lookDY+=e.clientY-lkLast.current.y;lkLast.current={x:e.clientX,y:e.clientY};};
  const lE=(e: React.PointerEvent)=>{if(lkId.current!==e.pointerId)return;lkId.current=null;inputRef.current.looking=false;};
  useEffect(()=>()=>{
    inputRef.current.mx=inputRef.current.my=0;
    inputRef.current.looking=false;
  },[inputRef]);
  const c=CLASSES[clsId];const cds=hud?.cds||{};
  const fighting=!plazaMode||hud?.bossActive;
  const sb=(icon: IconName,style: React.CSSProperties,onD: ()=>void,cdV: number,label?: string)=>(<button aria-label={label} onPointerDown={e=>{e.stopPropagation();onD();}} onClick={e=>{if(e.detail===0)onD();}} style={{position:'absolute',borderRadius:'50%',color:'#fff',fontWeight:900,touchAction:'none',zIndex:3,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',...style}}><GameIcon name={icon} size={Number(style.fontSize)||22}/>{cdV>0.05&&<div style={{position:'absolute',inset:0,background:'#000a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,fontWeight:900}}>{cdV.toFixed(1)}</div>}</button>);
  return(<>
    <div onPointerDown={lS} onPointerMove={lM} onPointerUp={lE} onPointerCancel={lE} onLostPointerCapture={lE} style={{position:'absolute',inset:0,touchAction:'none',zIndex:1}}/>
    <div ref={baseRef} onPointerDown={jS} onPointerMove={jM} onPointerUp={jE} onPointerCancel={jE} onLostPointerCapture={jE} style={{position:'absolute',left:18,bottom:22,width:132,height:132,borderRadius:'50%',background:'radial-gradient(circle,#ffffff28,#00000060)',border:'2px solid #ffffff50',touchAction:'none',zIndex:3}}>
      <div style={{position:'absolute',left:'50%',top:'50%',width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:'50%',background:'radial-gradient(circle,#ffcc33,#aa7700)',border:'2px solid #fff8',transform:`translate(${knob.x}px,${knob.y}px)`,boxShadow:'0 2px 8px #000a'}}/>
    </div>
    {fighting&&sb('fist',{right:16,bottom:16,width:92,height:92,fontSize:28,background:'radial-gradient(circle,#ff555588,#7a0000)',border:'3px solid #ff8888'} as React.CSSProperties,()=>inputRef.current.punches++,0,'Soco')}
    {fighting&&sb(c.s1,{right:120,bottom:99,width:72,height:72,fontSize:24,background:hud?.ready?.s1&&(cds.s1||0)<=0.05?'radial-gradient(circle,#ffaa3366,#7a4400)':'#1a1a22',border:'2px solid #ffaa55',opacity:hud?.ready?.s1?1:0.5} as React.CSSProperties,()=>inputRef.current.skill1=true,cds.s1||0,'Especial')}
    {fighting&&sb(c.s2,{right:25,bottom:118,width:72,height:72,fontSize:24,background:hud?.ready?.s2&&(cds.s2||0)<=0.05?'radial-gradient(circle,#bb55ff66,#3a0a55)':'#1a1a22',border:'2px solid #cc88ff',opacity:hud?.ready?.s2?1:0.5} as React.CSSProperties,()=>inputRef.current.skill2=true,cds.s2||0,'Especial supremo')}
    {sb(clsId==='ostronauti'?'rocket':'up',{right:fighting?120:18,bottom:16,width:plazaMode?78:70,height:plazaMode?78:70,fontSize:22,background:'radial-gradient(circle,#33ddff44,#0a3a6a)',border:'2px solid #7fd7ffaa'} as React.CSSProperties,()=>inputRef.current.jump=true,0,clsId==='ostronauti'?'Pular e tocar de novo no ar para voar':'Pular')}
  </>);
}

function HUD({hud,clsId}: {hud: any, clsId: ClassId}){
  if(!hud)return null;
  const ch=CHARACTER_DATA[clsId];
  const bar=(cur: number,max: number,c1: string,c2: string,lbl: string)=>(
    <div style={{display:'flex',alignItems:'center',gap:4,marginBottom:3}}>
      <span style={{fontSize:9,fontWeight:900,color:c1,minWidth:20,textShadow:`0 0 5px ${c1}88`}}>{lbl}</span>
      <div style={{flex:1,height:9,background:'#050a12',borderRadius:5,overflow:'hidden',border:'1px solid #ffffff11'}}>
        <div style={{width:`${Math.max(0,Math.min(100,cur/max*100))}%`,height:'100%',background:`linear-gradient(90deg,${c1},${c2})`,borderRadius:5,boxShadow:`0 0 5px ${c2}66`,transition:'width 0.25s ease'}}/>
      </div>
      <span style={{fontSize:8,color:'#66889a',minWidth:24,textAlign:'right'}}>{Math.ceil(cur)}</span>
    </div>
  );
  const m=hud.mission;
  return(<>
    <div style={{position:'absolute',top:46,left:8,zIndex:4,maxWidth:'min(205px, calc(100% - 96px))',pointerEvents:'none',fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{background:'linear-gradient(160deg,#080e1ee8,#0a1422e8)',backdropFilter:'blur(6px)',border:`1px solid ${ch.accentColor}33`,borderRadius:14,padding:'8px 10px 6px',boxShadow:'0 4px 20px #0009',width:144}}>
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
          <span style={{fontSize:11,color:'#ffcc33',fontWeight:900}}><GameIcon name="coins"/> {hud.zen}</span>
        </div>
      </div>
      {!hud.bossActive && <div style={{marginTop:5,padding:'4px 7px',borderRadius:8,background:'#071421dc',fontSize:11,lineHeight:1.4}}>
        <div style={{color:hud.zoneColor,fontWeight:700}}>{hud.zoneName}</div>
        {m&&<div style={{color:'#eef6ff'}}>{m.text} · {m.progress}/{m.target}</div>}
      </div>}
    </div>
  </>);
}

function ItemPower({ item }: { item: Item }) {
  return <div className="item-power">
    {item.slot === 'arma' ? <>
      <span aria-label={`Soco: mais ${item.atk}`} title="Soco"><GameIcon name="fist"/><strong>+{item.atk}</strong></span>
      <span aria-label={`Especial: mais ${specialBonus(item)}`} title="Especial"><GameIcon name="bolt"/><strong>+{specialBonus(item)}</strong></span>
    </> : <span aria-label={`Defesa: mais ${item.def}`} title="Defesa"><GameIcon name="shield"/><strong>+{item.def}</strong></span>}
  </div>;
}

function InventoryPanel({hud,inputRef,onClose}: {hud: Pick<Profile, 'inventory' | 'equipped'> | null, inputRef?: React.MutableRefObject<any>, onClose: ()=>void}){
  if(!hud)return null;const eq=hud.equipped;const rn: Record<string,string>={comum:'Comum',magico:'Mágico',raro:'Raro',excelente:'Excelente',lendario:'Lendário'};
  const slot=(s: Item['slot'],label: string)=>{const it=eq[s];return(<div style={{flex:1,border:`2px solid ${it?it.rarityHex:'#333'}`,borderRadius:10,padding:'8px 6px',textAlign:'center',background:'#0a0a14',minHeight:70}}><div style={{fontSize:9,color:'#888',marginBottom:4,textTransform:'uppercase'}}>{label}</div>{it?<><div style={{fontSize:18}}><GameIcon name={s==='arma'?'swords':'shield'}/></div><div style={{fontSize:10,color:it.rarityHex,fontWeight:700}}>{it.name}{it.plus>0?` +${it.plus}`:''}</div><div style={{fontSize:9,color:'#aaa'}}><ItemPower item={it}/></div></>:<div style={{color:'#444',fontSize:11,paddingTop:16}}>vazio</div>}</div>);};
  return(<div onClick={onClose} style={{position:'fixed',inset:0,background:'#000b',zIndex:50,display:'flex',alignItems:'center',justifyContent:'center',padding:14}}>
    <div className="game-inventory" onClick={e=>e.stopPropagation()} style={{width:'100%',maxWidth:440,maxHeight:'82vh',overflowY:'auto',background:'linear-gradient(160deg,#101828,#080e18)',border:'2px solid #22ff8844',borderRadius:16,padding:14,boxShadow:'0 0 40px #000'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><h3 style={{color:'#22ff88',fontFamily:'Georgia,serif',fontSize:17,margin:0}}><GameIcon name="backpack"/> Inventário</h3><button aria-label="Fechar inventário" onClick={onClose} style={{background:'#333',border:'none',borderRadius:6,color:'#aaa',padding:'4px 10px',cursor:'pointer',fontSize:14}}><GameIcon name="close"/></button></div>
      <div style={{fontSize:11,color:'#888',marginBottom:6}}>Equipamento Atual</div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>{slot('arma','Arma')}{slot('armadura','Armadura')}</div>
      <div style={{fontSize:11,color:'#888',marginBottom:6}}>Mochila ({hud.inventory?.length||0}/24)</div>
      {(!hud.inventory||hud.inventory.length===0)&&<div style={{color:'#555',fontSize:12,textAlign:'center',padding:'18px 0'}}>Nenhum item — derrote inimigos para conseguir loot!</div>}
      <div style={{display:'flex',flexDirection:'column',gap:6}}>{(hud.inventory||[]).map((it: Item)=>(<div key={it.uid} style={{display:'flex',alignItems:'center',gap:8,padding:'7px 9px',border:`1px solid ${it.rarityHex}55`,borderRadius:9,background:'#0a0a1488'}}><span style={{fontSize:18}}><GameIcon name={it.slot==='arma'?'swords':'shield'}/></span><div style={{flex:1}}><div style={{fontSize:15,color:it.rarityHex,fontWeight:700}}>{it.name}{it.plus>0&&<span style={{color:'#ffcc33'}}> +{it.plus}</span>}</div><div style={{fontSize:10,color:'#888'}}>{rn[it.rarity]} · Nível {it.lvl}<ItemPower item={it}/></div></div>{inputRef&&<><button aria-label={`Equipar ${it.name}`} onClick={()=>inputRef.current.equipItem=it.uid} style={{padding:'4px 9px',borderRadius:6,border:'1px solid #33ff99',background:'#33ff9922',color:'#33ff99',fontSize:10,fontWeight:700,cursor:'pointer'}}><GameIcon name="check" size={19}/></button><button aria-label={`Vender ${it.name}`} onClick={()=>inputRef.current.sellItem=it.uid} style={{padding:'4px 7px',borderRadius:6,border:'1px solid #ffcc3355',background:'#ffcc3311',color:'#ffcc33',fontSize:10,cursor:'pointer'}}><GameIcon name="coins" size={19}/></button></>}</div>))}</div>
    </div>
  </div>);
}

function Picker({onPick,onBack}: {onPick: (id: ClassId)=>void, onBack: ()=>void}) {
  const [selected, setSelected] = useState<ClassId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const character = selected && CHARACTER_DATA[selected];

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return <main className="robot-picker game-themed-screen">
    <header><button className="game-toolbar-button" onClick={onBack}>Menu</button></header>
    <div className="robot-picker-grid" aria-label="Escolha seu robô">
      {MENU_CHAR_ORDER.map(id => {
        const robot = CHARACTER_DATA[id];
        return <button key={id} className="robot-picker-card" aria-label={robot.name}
          style={{ borderColor: robot.accentColor }} onClick={()=>setSelected(id)}>
          <img src={robot.thumbnail} alt="" draggable={false}/>
        </button>;
      })}
    </div>
    <dialog ref={dialog} className="robot-picker-dialog" onClose={()=>setSelected(null)}>
      {character && selected && <>
        <h2>{character.name}</h2>
        <button className="game-toolbar-button" autoFocus onClick={()=>onPick(selected)}>
          <GameIcon name="play"/> Iniciar jornada
        </button>
        <button className="game-toolbar-button" onClick={()=>dialog.current?.close()}>Voltar</button>
      </>}
    </dialog>
  </main>;
}

const lumiLines = {
  arrival: 'A célula ficou no alto! Pule e toque no foguete de novo no ar. Depois, traga a célula até mim.',
  return: 'Você achou a célula! Vamos acender o farol.',
};
const canNarrate = () => typeof window.SpeechSynthesisUtterance === 'function' && !!window.speechSynthesis;
function narrateLumi(line: string) {
  if (!canNarrate()) return;
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(line);
  speech.lang = 'pt-BR';
  speech.rate = 0.9;
  window.speechSynthesis.speak(speech);
}

function Game3D({clsId,onBack,profile,onProgress,onQuality}: {onQuality:(q:Quality)=>void,profile: Profile, clsId: ClassId, onBack: ()=>void, onProgress: (run: SavedRun)=>void}){
  const progress = useRef<SavedRun>({
    inventory: profile.inventory, equipped: profile.equipped, level: profile.level,
    xp: profile.xp, coins: profile.coins, bossProgress: profile.bossProgress,
    missions:profile.missions, world:profile.world, currentZone:profile.currentZone,
  });
  const inputRef=useRef({readingJournal:false,readingTower:false,towerAction:null as "guide"|"chest"|null,mapOpen:false,travel:false,pinRequest:null as number|null,cancelGlide:false,mx:0,my:0,lookDX:0,lookDY:0,looking:false,dismissedCelebration:profile.world.stage==="lit",jump:false,interact:false,continueDialogue:false,punches:0,skill1:false,skill2:false,equipItem:null as string|null,sellItem:null as string|null,summonBoss:false,keys:{} as Record<string,boolean>});
  const hudRef=useRef<any>(null),sizeRef=useRef({w:360,h:640}),overlayRef=useRef<HTMLCanvasElement>(null);
  const[hud,setHud]=useState<any>(null);const[showInv,setShowInv]=useState(false);
  const quality = profile.quality;
  const qualityRef = useRef<Quality>(quality);
  qualityRef.current = quality;
  const[showQ,setShowQ]=useState(false);
  const plazaMode=true;
  const [celebrationDismissed, setCelebrationDismissed] = useState(profile.world.stage==="lit");
  const [mapOpen,setMapOpen]=useState(false);
  const [towerDialog,setTowerDialog]=useState(false);
  const [journalOpen,setJournalOpen]=useState(false);
  const [guideLine,setGuideLine]=useState<string|null>(null);
  const journalTrigger=useRef<HTMLButtonElement>(null);
  const plazaHud = plazaMode ? hud?.plaza as { stage: PlazaStage; x:number;z:number;regionalGuide:number;nearPortal:number;nearGuide:boolean;nearChest:boolean;gliding:boolean;airborne:boolean;fuel:number; talking: boolean; canTalk: boolean } | undefined : undefined;
  useEffect(()=>{
    const dn=(e: KeyboardEvent)=>{inputRef.current.keys[e.key.toLowerCase()]=true;if(e.key===' '){if(!e.repeat)inputRef.current.jump=true;e.preventDefault();}if(e.key.toLowerCase()==='j'&&!e.repeat)inputRef.current.punches++;if(e.key==='i'&&!e.repeat)setShowInv(v=>!v);};
    const up=(e: KeyboardEvent)=>{inputRef.current.keys[e.key.toLowerCase()]=false;};
    window.addEventListener('keydown',dn);window.addEventListener('keyup',up);
    const iv=setInterval(()=>{if(hudRef.current)setHud(hudRef.current);},140);
    return()=>{window.removeEventListener('keydown',dn);window.removeEventListener('keyup',up);clearInterval(iv);};
  },[plazaMode]);
  const dialogue = plazaHud?.stage === 'return' ? lumiLines.return : lumiLines.arrival;
  useEffect(() => () => { if (canNarrate()) window.speechSynthesis.cancel(); }, []);
  const celebrating = plazaHud?.stage === 'lit' && !celebrationDismissed;
  function toggleJournal(open:boolean) {
    Object.assign(inputRef.current,{readingJournal:open,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:false});
    setJournalOpen(open);
    if(!open)journalTrigger.current?.focus({preventScroll:true});
  }
  const exploring = plazaHud?.stage==='lit' && !celebrating;
  const {portals,pin,returned,tower}=profile.world;
  const towerLine=tower.stage==='offer'?quest.offer:tower.stage==='turnIn'||tower.stage==='chest'?quest.turnIn:tower.stage==='done'?quest.done:quest.collect;
  const portGoal=tower.stage==='done'?activeMission(profile.world):null;
  const towerGoal={offer:'Fale com Tico',collect:'Engrenagens '+tower.gears.length+'/'+quest.gears.length,turnIn:'Volte para Tico',chest:'Abra o baú',done:profile.world.portRings<port.rings.length?'Vá ao Porto Espacial':'Relógio consertado'}[tower.stage];
  function openTowerDialog() {
    Object.assign(inputRef.current,{readingTower:true,mx:0,my:0,lookDX:0,lookDY:0,jump:false,keys:{}});
    setTowerDialog(true);
    narrateLumi(towerLine);
  }
  const from=plazaHud?.nearPortal ?? -1;
  const dest=from===4 || (pin!==from && portals.includes(pin)) ? pin : 4;
  const canTravel=exploring && from>=0 && dest!==from && portals.includes(dest);
  const currentRegion=exploring?regionAt(plazaHud.x,plazaHud.z):null;
  const regionalBoss=[5,8,7,1,2].indexOf(currentRegion??-1);
  let explorationGoal=returned?'Explore o mapa':portals.includes(1)?'Volte pelo portal':'Siga as luzes até a torre';
  if(currentRegion===1)explorationGoal=towerGoal;
  else if(portGoal&&(currentRegion===port.region||profile.world.portRings<port.rings.length))explorationGoal=portGoal.goal;
  if(regionalBoss>=0&&!profile.bossProgress.regional.includes(regionalBoss)&&
     (regionalBoss!==3||tower.stage==='done')&&(regionalBoss!==1||profile.world.portRings===port.rings.length)){
    explorationGoal=lairs[regionalBoss].hint;
  }
  const c=CLASSES[clsId];
  return(<div className="game-play-screen" style={{position:'fixed',inset:0,overflow:'hidden',background:'#7bceef'}}>
    <Scene3D clsId={clsId} inputRef={inputRef} hudRef={hudRef} overlayRef={overlayRef} sizeRef={sizeRef} qualityRef={qualityRef} plazaMode={plazaMode} progress={progress} onProgress={onProgress}/>
    <canvas ref={overlayRef} style={{position:'absolute',inset:0,zIndex:2,pointerEvents:'none'}}/>
    {hud?.bossActive&&<div className="regional-health"><GameIcon name="shield" size={18}/>
      <meter aria-label="Vida do robô" min={0} max={hud.maxHp} value={Math.max(0,hud.hp)}/></div>}
    {hud?.debugReport&&<output className="game-debug">{hud.debugReport}</output>}
    {plazaMode ? <div className="plaza-goal"><strong>{exploring?regionNames[regionAt(plazaHud.x,plazaHud.z)]:'Praça do Farol'}</strong><div>{exploring?<><GameIcon name={returned?'check':portals.includes(1)?'orbit':'clock'}/> {explorationGoal}</>:PLAZA_GOALS[plazaHud?.stage ?? 'arrival']}</div></div> : <HUD hud={hud} clsId={clsId}/>}
    {exploring&&!towerDialog&&!guideLine&&<AdventureMap x={plazaHud.x} z={plazaHud.z} visited={profile.world.explored} pin={pin} open={mapOpen}
      onPin={id=>{inputRef.current.pinRequest=id;}} onOpen={value=>{Object.assign(inputRef.current,{mapOpen:value,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:false});setMapOpen(value);}}/>}
    {exploring && plazaHud.airborne && !mapOpen && <div className="adventure-flight"><GameIcon name={plazaHud.gliding?'wind':'rocket'}/><meter aria-label="Energia do jato" min={0} max={1} value={plazaHud.fuel}/></div>}
    {canTravel&&!towerDialog&&!mapOpen&&!guideLine&&plazaHud.regionalGuide<0&&<button className="plaza-talk" onClick={()=>{inputRef.current.travel=true;narrateLumi('Vamos para '+regionNames[dest]);}}><GameIcon name="orbit"/> {regionNames[dest]}</button>}
    {!mapOpen&&!journalOpen&&!guideLine&&!towerDialog&&!plazaHud?.talking&&!celebrating&&<Controls inputRef={inputRef} hud={hud} clsId={clsId} plazaMode={plazaMode}/>}
    {exploring&&!mapOpen&&!towerDialog&&plazaHud.nearGuide&&!(plazaHud.nearChest&&tower.stage==='chest')&&
      <button className="plaza-talk" onClick={openTowerDialog}><GameIcon name="speech" size={22}/> Falar com Tico</button>}
    {exploring&&!mapOpen&&!towerDialog&&plazaHud.nearChest&&tower.stage==='chest'&&
      <button className="plaza-talk" onClick={()=>{inputRef.current.towerAction='chest';}}><GameIcon name="backpack" size={22}/> Abrir baú</button>}
    {journalOpen&&<MissionJournal world={profile.world} onClose={()=>toggleJournal(false)} onVoice={narrateLumi}
      onPin={id=>{inputRef.current.pinRequest=id;}}/>}
    {exploring&&!mapOpen&&!towerDialog&&!guideLine&&!hud?.bossActive&&plazaHud.regionalGuide>=0&&
      <button className="plaza-talk" onClick={()=>{
        const line=regionalGuides[plazaHud.regionalGuide].line;
        Object.assign(inputRef.current,{readingTower:true,keys:{},mx:0,my:0,jump:false});
        setGuideLine(line);narrateLumi(line);
      }}><GameIcon name="speech" size={22}/> Conversar</button>}
    {guideLine&&<section className="plaza-dialogue" role="dialog" aria-label="Conversa com o guia">
      <strong>Guia da região</strong><p>{guideLine}</p>
      <button className="game-toolbar-button" aria-label="Ouvir guia" onClick={()=>narrateLumi(guideLine)}><GameIcon name="volume" size={22}/></button>{' '}
      <button className="game-toolbar-button" onClick={()=>{inputRef.current.readingTower=false;setGuideLine(null);}}>Continuar</button>
    </section>}
    {towerDialog&&<section className="plaza-dialogue" role="dialog" aria-label="Conversa com Tico">
      <strong>{quest.npc} · {quest.title}</strong><p>{towerLine}</p>
      <button className="game-toolbar-button" aria-label="Ouvir Tico de novo" onClick={()=>narrateLumi(towerLine)}><GameIcon name="volume" size={22}/></button>{' '}
      <button className="game-toolbar-button" onClick={()=>{
        inputRef.current.readingTower=false;
        inputRef.current.towerAction='guide';
        if(canNarrate())window.speechSynthesis.cancel();
        setTowerDialog(false);
      }}><GameIcon name="check"/> {tower.stage==='offer'?'Vamos lá':tower.stage==='turnIn'?'Entregar engrenagens':'Continuar'}</button>
    </section>}
    {plazaHud?.canTalk&&!plazaHud.talking&&(plazaHud.stage==='arrival'||plazaHud.stage==='return')&&
      <button className="plaza-talk" onClick={()=>{inputRef.current.mx=0;inputRef.current.my=0;inputRef.current.interact=true;narrateLumi(dialogue);}}><GameIcon name="speech" size={22}/> Conversar</button>}
    {plazaHud?.talking&&<section className="plaza-dialogue" aria-label="Conversa com Lumi">
      <strong>Lumi</strong>
      <p>{dialogue}</p>
      {canNarrate()&&<button className="game-toolbar-button" aria-label="Ouvir Lumi de novo" onClick={()=>narrateLumi(dialogue)}>
        <GameIcon name="volume" size={22}/>
      </button>}
      {' '}
      <button className="game-toolbar-button" onClick={()=>{inputRef.current.continueDialogue=true;if(canNarrate())window.speechSynthesis.cancel();}}><GameIcon name={plazaHud.stage==='arrival'?'rocket':'bolt'}/> {plazaHud.stage==='arrival'?'Vamos lá':'Acender farol'}</button>
    </section>}
    {celebrating&&<section className="plaza-dialogue plaza-finish" aria-label="Missão concluída" role="status">
      <strong><GameIcon name="check"/> Missão concluída</strong>
      <p>As luzes mostram o caminho até a Torre do Tempo. Encontre o portal para voltar!</p>
      <div>
        <button className="game-toolbar-button" onClick={()=>{
          inputRef.current.dismissedCelebration=true;
          setCelebrationDismissed(true);narrateLumi("Siga as luzes até a Torre do Tempo! Na rampa, pule e toque de novo no foguete para planar.");
        }}><GameIcon name="clock"/> Encontrar a torre</button>
      </div>
    </section>}
    {showInv&&<InventoryPanel hud={hud??profile} inputRef={inputRef} onClose={()=>setShowInv(false)}/>}
    <div style={{position:'absolute',top:0,left:0,right:0,height:42,background:'linear-gradient(180deg,#000000cc,#00000000)',display:'flex',alignItems:'center',padding:'0 10px',gap:8,zIndex:5}}>
      <span style={{color:c.glow,fontWeight:900,fontSize:14,fontFamily:'Georgia,serif'}}>{c.name}</span><div style={{flex:1}}/>
      {plazaMode&&!celebrating&&!towerDialog&&!guideLine&&!plazaHud?.talking&&<button ref={journalTrigger} className="game-toolbar-button journal-trigger"
        aria-label="Diário de Missões" onClick={()=>toggleJournal(true)}><GameIcon name="check" size={19}/> Diário</button>}
      <button className="game-toolbar-button" onClick={()=>setShowQ(v=>!v)} aria-expanded={showQ} aria-label="Qualidade gráfica"><GameIcon name="settings"/></button>
      <button className="game-toolbar-button" onClick={()=>setShowInv(v=>!v)} aria-label="Inventário"><GameIcon name="backpack"/></button>
      <button onClick={onBack} className="game-toolbar-button">Sair</button>
    </div>
    {showQ&&<div className="game-quality-options" aria-label="Qualidade gráfica">
      {qualities.map(q=><button key={q} className="game-toolbar-button" aria-pressed={quality===q} onClick={()=>{onQuality(q);setShowQ(false);}}>{qualityNames[q]}</button>)}
    </div>}
    {!plazaMode&&<div className="game-keyboard-help">Arraste para girar a câmera · J ataca · K/L habilidades · I inventário · Shift corre</div>}
  </div>);
}

function CityArtwork() {
  return <div className="city-artwork" aria-hidden="true">
    <img src={cityArtwork} alt="" draggable={false} fetchPriority="high"/>
  </div>;
}

function MainMenu({profile,onBattle,onCharacters,onSave,onBosses,onCityMap,onPowers}: {profile:Profile,onSave:(p:Partial<Profile>)=>Promise<void>,onBattle:()=>void,onCharacters:()=>void,onBosses:()=>void,onCityMap:()=>void,onPowers:()=>void}){
  const[showSet,setShowSet]=useState(false);
  const[showBackpack,setShowBackpack]=useState(false);
  return <main className="game-home">
    <header className="game-home-header">
      <button className="game-home-account" onClick={()=>setShowSet(true)} aria-label="Abrir conta">
        <GameIcon name="robot" size={24}/>
        <span className="game-profile-name">{profile.nickname}<span className="game-profile-level">
          <strong aria-label={`Nível ${profile.level}`}>{profile.level}</strong><progress aria-label="Experiência" max={expNeed(profile.level)} value={profile.xp}/>
        </span></span>
        <GameIcon name="settings" size={18}/>
      </button>
      <div className="game-home-wallet">
        <span aria-label={`${profile.energy} de energia`}><GameIcon name="bolt"/> {profile.energy}</span>
        <span aria-label={`${profile.coins} moedas`}><GameIcon name="coins"/> {profile.coins}</span>
        <span aria-label={`${profile.gems} gemas`}><GameIcon name="gem"/> {profile.gems}</span>
      </div>
    </header>
    <section className="game-home-main">
      <h1 className="game-sr-only">Robôs do Lucca</h1>
      <CityArtwork/>
      <button className="game-home-play" onClick={onBattle}><GameIcon name="play"/> Jogar</button>
      <nav aria-label="Explorar o jogo" className="game-home-links">
        <button onClick={onCharacters}><GameIcon name="robot"/> Robôs</button>
        <button onClick={()=>setShowBackpack(true)}><GameIcon name="backpack"/> Inventário</button>
        <button onClick={onCityMap}><GameIcon name="map"/> Cidade</button>
        <button onClick={onPowers}><GameIcon name="bolt"/> Poderes</button>
        <button onClick={onBosses}><GameIcon name="skull"/> Chefões</button>
      </nav>
    </section>
    {showBackpack&&<InventoryPanel hud={profile} onClose={()=>setShowBackpack(false)}/>}
    {showSet&&<ProgressSettings profile={profile} onSave={onSave} close={()=>setShowSet(false)}/>}
  </main>;
}

function BootScreen() {
  return <main className="game-home game-boot" aria-busy="true">
    <CityArtwork/>
    <div role="status"><GameIcon name="rocket" size={26}/> Carregando</div>
  </main>;
}

export default function App(){
  const[status,setStatus]=useState<'loading'|'ready'>('loading');
  const[profile,setProfile]=useState<Profile|null>(null);
  const[screen,setScreen]=useState<'menu'|'picker'|'game'|'bosses'|'citymap'|'powers'>('menu');
  const[clsId,setClsId]=useState<ClassId|null>(null);
  const profileRef=useRef<Profile|null>(null);
  useEffect(() => {
    const suppressGameMenu = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('input, textarea, [contenteditable="true"]')) {
        event.preventDefault();
      }
    };
    document.addEventListener('contextmenu', suppressGameMenu);
    return () => document.removeEventListener('contextmenu', suppressGameMenu);
  }, []);
  const [saveError,setSaveError] = useState('');
  useEffect(()=>{
    let mounted = true;
    loadProfile().then(p=>{
      if (!mounted) return;
      profileRef.current=p;setProfile(p);setStatus('ready');
    }).catch(()=>{if(mounted)setSaveError('Não foi possível abrir o progresso neste navegador. Os dados anteriores foram preservados.');});
    return ()=>{mounted=false;};
  },[]);
  const savePatch = useCallback((patch:Partial<Profile>) => {
    const current = profileRef.current!;
    const next = {...current,...patch,lastSavedAt:Date.now()};
    profileRef.current=next;
    setProfile(next);
    return saveProfile(next).catch((err)=>{
      setSaveError(err instanceof Error && err.message.startsWith('Outra aba') ? err.message :
        'Não foi possível gravar neste aparelho. Você pode copiar o progresso desta sessão antes de reabrir.');
      throw err;
    });
  },[]);
  const record = useCallback((patch:Partial<Profile>) => { void savePatch(patch).catch(()=>{}); },[savePatch]);
  if(saveError) return <main className="progress-backdrop"><section className="progress-settings" role="alert"><h2>Progresso</h2><p>{saveError}</p>
    {profile&&<details><summary>Resgatar a partida desta sessão</summary><ProgressSettings profile={profile} onSave={savePatch} close={()=>location.reload()}/></details>}
    <button onClick={()=>location.reload()}>Reabrir o jogo</button></section></main>;
  if(status==='loading')return <BootScreen/>;
  if(!profile)return <BootScreen/>;
  if(screen==='bosses')return <BossScreen onBack={()=>setScreen('menu')} regional={profile.bossProgress.regional}/>;
  if(screen==='citymap')return <CityMapScreen onBack={()=>setScreen('menu')}/>;
  if(screen==='powers')return <PowersScreen onBack={()=>setScreen('menu')}/>;
  const startJourney = (id: ClassId) => {
    const selected=profile.world.stage==='lit'?id:'ostronauti';
    record({selectedRobot:selected});
    setClsId(selected);
    setScreen('game');
  };
  if(screen==='menu')return <MainMenu profile={profile} onBattle={()=>startJourney(profile.world.stage==='lit'?profile.selectedRobot:'ostronauti')} onCharacters={()=>setScreen('picker')} onSave={savePatch} onBosses={()=>setScreen('bosses')} onCityMap={()=>setScreen('citymap')} onPowers={()=>setScreen('powers')}/>;
  if(screen==='picker')return <Picker onPick={startJourney} onBack={()=>setScreen('menu')}/>;
  return <Game3D profile={profile} clsId={clsId!} onProgress={record} onQuality={q=>record({quality:q})} onBack={()=>setScreen('menu')}/>;
}
