import {patrolColors as eCols,patrolPoints,type PatrolPoint as Patrol} from '../../api-server/src/game/patrol-points.js';
import {FriendsTerminal} from './components/FriendsTerminal';
import {coopApi,coopHit,friendsTerminalPoint,useCoop,type CoopFrame,type Room} from './lib/coop';
import {makeFriendsTerminal,makePartners} from './lib/coop-scene';
import {buildWildFalls,wildLookout} from './lib/wild-falls';
import {wildGuide,wildRegion} from './data/trail-guides-data';
import {DiscoveryAlbum} from './components/DiscoveryAlbum';
import {sideQuests,type SideQuestId} from './data/side-quests';
import {buildSideQuestMarkers} from './lib/side-quest-markers';
import { robotPortraitUrl } from './data/robot-portraits';
import {buildContactShadow,finishRobot} from './lib/robots/finish';
import {actions,inPowerRange,launchSpeed} from './data/robot-actions';
import {buildActionEffects} from './lib/robots/action-effects';
import { robotModels } from './lib/robots';
import { hardheadDamage, hardheadShield } from './lib/cabeca-dura';
import { playGameSound, playPowerSound, soundEffectsEnabled, toggleSoundEffects, unlockGameAudio } from './lib/game-audio';
import {buildLairMarkers,regionalGuides,regionalEncounter,regionalRematchAt,retreatRadius} from './lib/regional-bosses';
import port from './data/port-quest.json';
import {lairMissions,missionCleared,volcanicCacheUnlocked} from './data/lair-missions';
import {buildLairBeacons} from './lib/lair-beacons';
import { FORTRESS_BOSS, PORT_BOSS, countRegionalBadges, lairs, nextRegionalBoss } from './data/regional-lairs';
import {buildPortQuest,crossesFlightRing} from './lib/port-quest';
import quest from './data/tower-quest.json';
import {actAtTower, buildTowerQuest, collectGear} from './lib/tower-quest';
import {buildCityLagoon, bridgeFloor} from './lib/city-lagoon';
import {buildVolcanicLake, lavaAudibleDistance, lavaBanks, lavaBridgeFloor, lavaCrossingTarget, lavaShoreReached, nearestLavaBank, touchesLava} from './lib/volcanic-lake';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {coastalSky} from './lib/coastal-sky';
import { AdventureMap, regionNames } from './components/AdventureMap';
import { buildAdventureWorld } from './lib/adventure-world';
import {onTowerTrail} from './lib/tower-trail';
import { portalAt, portalPoint, regionAt } from './lib/exploration';
import { getGuideHeading, guideJourney, type JourneyGuide } from './lib/journey-guide';
import { batchRigidPieces } from './lib/static-meshes';
import { loadProfile, saveProfile, qualities, type Profile, type Item, type ClassId, type SavedRun, type Quality } from './lib/profile';
import { qualityNames, controlRenderer } from './lib/render-quality';
import { ProgressSettings } from './components/ProgressSettings';
import cityArtwork from './assets/IMG_4581_1780875254934.webp';
import { combatDamage, experienceForLevel as expNeed, patrolExperience, patrolStats, regionalBossDamage, regionalBossHealth, regionalBossHit, regionalBossReward } from './lib/combat-balance';
import { buildTrailGuides, trailGuides } from './lib/trail-guides';
import {buildVolcanicCache,volcanicCachePoint,volcanicCacheReward} from './lib/volcanic-cache';
import { GameIcon, type IconName } from './components/GameIcon';
import { buildLighthousePlaza, moveInPlaza, PLAZA_GOALS, type PlazaStage } from './lib/lighthouse-plaza';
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
  cabecaDura:  {name:"Cabeça Dura",     color:0x3355bb,glow:"#55aaff",role:"Tanque",     power:"Escudo Impenetrável", s1:"shield",s2:"bolt"},
  magico:      {name:"Mágico",          color:0x7722aa,glow:"#cc44ff",role:"Conjurador", power:"Esferas de Energia",  s1:"sparkles",s2:"wind"},
} as const;

const coinFormat = new Intl.NumberFormat('pt-BR');
const BAG_CAPACITY = 24;
type InventoryAction = { type:'equip'|'sell'; uid:string };
type SessionPanel = 'pause' | 'settings' | 'inventory' | 'album' | 'friends' | null;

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

function buildSimpleEnemy(color: number){
  const g=new THREE.Group();
  const bm=MAT(color,{emissive:0xff0000,emissiveIntensity:0,shin:40}),dk=MAT(0x111111),eym=GMAT(0xff4422);
  g.add(MK(new RoundedBoxGeometry(0.95,1.03,0.62,1,0.12),bm,0,1.52,0));
  g.add(MK(B(0.37,0.14,0.05),eym,0,1.67,0.324));g.add(MK(B(0.78,0.36,0.5),dk,0,1.0,0));
  const head=GRP(0,2.35,0);g.add(head);head.add(MK(new RoundedBoxGeometry(0.65,0.60,0.58,1,0.1),bm,0,0,0));head.add(MK(SP(0.1,8,8),eym,-0.15,0.04,0.3));head.add(MK(SP(0.1,8,8),eym,0.15,0.04,0.3));
  head.add(MK(CY(0.04,0.04,0.28,6),dk,0,0.38,0));head.add(MK(SP(0.06,6,6),eym,0,0.54,0));
  const armL=GRP(-0.66,2.0,0);g.add(armL);armL.add(MK(B(0.24,0.84,0.24),bm,0,-0.42,0));armL.add(MK(B(0.28,0.28,0.28),dk,0,-0.92,0));
  const armR=GRP(0.66,2.0,0);g.add(armR);armR.add(MK(B(0.24,0.84,0.24),bm,0,-0.42,0));armR.add(MK(B(0.28,0.28,0.28),dk,0,-0.92,0));
  const legL=GRP(-0.26,0.95,0);g.add(legL);legL.add(MK(B(0.3,0.9,0.3),dk,0,-0.45,0));legL.add(MK(B(0.36,0.18,0.5),MAT(0x222233),0,-0.95,0.07));
  const legR=GRP(0.26,0.95,0);g.add(legR);legR.add(MK(B(0.3,0.9,0.3),dk,0,-0.45,0));legR.add(MK(B(0.36,0.18,0.5),MAT(0x222233),0,-0.95,0.07));
  g.userData={parts:{head,armL,armR,legL,legR},bodyMat:bm};return g;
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

function Scene3D({clsId,inputRef,hudRef,overlayRef,sizeRef,qualityRef,plazaMode,progress,onProgress,coop}: {coop?:React.MutableRefObject<CoopFrame>;progress: React.MutableRefObject<SavedRun>, onProgress: (run: SavedRun)=>void, plazaMode: boolean, clsId: ClassId, inputRef: React.MutableRefObject<any>, hudRef: React.MutableRefObject<any>, overlayRef: React.MutableRefObject<HTMLCanvasElement|null>, sizeRef: React.MutableRefObject<{w:number,h:number}>, qualityRef: React.MutableRefObject<Quality>}){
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
    if (coopApi && plaza && !coop) {
      plaza.root.add(makeFriendsTerminal());
      plaza.solids.push({...friendsTerminalPoint,radius:.56,bottom:0,top:1.98});
    }
    const partners=coop?makePartners(scene):null;
    const adventure = plaza ? buildAdventureWorld() : null;
    if (adventure) scene.add(adventure.root);
    const markers=adventure?buildLairMarkers():null;
    if(markers)scene.add(markers.root);
    let regional=saved.bossProgress.regional;
    const coopStart=coop?.current.room;
    let lastWarp=coopStart?.me.warp??0, hadConnection=true;
    const towerScene=adventure?buildTowerQuest():null;
    if(towerScene)scene.add(towerScene.root);
    let tower=saved.world.tower;
    let portRings=saved.world.portRings, lairBeacons=saved.world.lairBeacons;
    let lavaChestOpened=saved.world.lavaChestOpened;
    let sideProgress=saved.world.sideQuests;
    let wildFallsSeen=saved.world.wildFallsSeen, nextWaterfallSound=0;
    const portScene=adventure?buildPortQuest():null;
    if(portScene)scene.add(portScene.root);
    const lastPortPosition=new THREE.Vector3();
    let enteredPort=false;
    const near=(point:{x:number;z:number},radius:number)=>player.position.y<2 &&
      Math.hypot(player.position.x-point.x,player.position.z-point.z)<radius;
    const objectiveHalo=plaza?new THREE.Mesh(new THREE.TorusGeometry(.68,.021,5,30),
      new THREE.MeshBasicMaterial({color:0xffdf79,toneMapped:false})):null;
    if (objectiveHalo) {
      objectiveHalo.rotation.x=-Math.PI/2;
      objectiveHalo.visible=false;
      scene.add(objectiveHalo);
    }
    const lagoon=plaza ? buildCityLagoon() : null;
    if(lagoon) scene.add(lagoon.root);
    const lava = plaza ? buildVolcanicLake() : null;
    if (lava) scene.add(lava.root);
    const walkingHeight=(x:number,z:number)=>Math.max(adventure?.floor(x,z)??0,bridgeFloor(x,z),lavaBridgeFloor(x,z));
    const wildFalls=plaza?buildWildFalls():null;
    if (wildFalls && plaza) {
      scene.add(wildFalls.root);
      plaza.solids.push(...wildFalls.solids);
    }
    const sideMarkers=plaza?buildSideQuestMarkers(walkingHeight):null;
    if (sideMarkers) scene.add(sideMarkers.root);
    const volcanicCache=plaza?buildVolcanicCache(walkingHeight):null;
    if (volcanicCache) scene.add(volcanicCache.root);
    const regionalBeacons=plaza?buildLairBeacons(walkingHeight):null;
    if (regionalBeacons) scene.add(regionalBeacons.root);
    const trail=plaza?buildTrailGuides(walkingHeight):null;
    if (trail && plaza) {
      scene.add(trail.root);
      for (const {x,z} of trailGuides) {
        const bottom=walkingHeight(x,z);
        plaza.solids.push({x,z,radius:.52,bottom,top:bottom+2.05});
      }
    }
    let nearbyResident=-1;
    let explored = saved.world.explored, portals = saved.world.portals;
    let pin = saved.world.pin, returned = saved.world.returned, nearPortal = -1;
    let gliding = false;
    let plazaStage: PlazaStage = saved.world.stage;
    let talking = false;
    if (plaza) {
      scene.add(plaza.root);
    }
    const astronaut=clsId==='ostronauti', defender=clsId==='cabecaDura';
    const model=robotModels[clsId]();
    let jetTime = 0, jetUsed = false, landing = 0;
    const player=model.root;
    finishRobot(player,CLASSES[clsId].color);
    const contactShadow=buildContactShadow();
    scene.add(contactShadow.mesh);
    let lastSupportY=0;
    const restored=saved.world[sceneKey];
    player.position.set(restored.x, restored.y, restored.z);
    lastSupportY=restored.y;
    let lavaBank=nearestLavaBank(restored.x), nextLavaSound=0;
    if (!plaza && obstacles.some(o=>Math.hypot(player.position.x-o.x,player.position.z-o.z)<o.r+0.72)) player.position.set(0,0,14);
    player.rotation.y=coopStart?.me.pos.yaw??Math.PI;scene.add(player);
    type Enemy = {
      g:THREE.Group; bodyMat:THREE.MeshPhongMaterial; parts:{legL:THREE.Object3D;legR:THREE.Object3D;armR:THREE.Object3D};
      networkId?:number;networkStrike?:number;home?:Patrol; windup:number; hp:number; maxHp:number; alive:boolean; lastAtk:number; flash:number;
      wt:number; wa:number; animT:number; lunge:number; defeats:number; zen:number; respawnAt:number; slowUntil:number;
    };
    const enemies: Enemy[] = [];
    const patrols = patrolPoints.filter(patrol=>!patrol.coopOnly);
    const networkEnemies = new Map<number,Enemy>();
    const spawnedPatrols = new Set<Patrol>();
    const activeEnemy = (enemy: Enemy) => enemy.alive && enemy.g.visible;
    function arenaPoint(clearance:number) {
      let x=0,z=0;
      do {x=Math.random()*110-55;z=Math.random()*110-55;}
      while (Math.hypot(x-player.position.x,z-player.position.z)<clearance);
      return {x,z};
    }
    function spawnEnemy(home?:Patrol,networkId?:number) {
      const {x,z}=home ?? arenaPoint(16);
      const model=buildSimpleEnemy(home?.tint ?? eCols[Math.floor(Math.random()*eCols.length)]);
      model.scale.setScalar(home?.guard?1.15:.92);
      model.position.set(x,home?walkingHeight(x,z):0,z);
      model.rotation.y=Math.random()*Math.PI*2;
      scene.add(model);
      const hp=home ? patrolStats(G.level,!!home.guard).hp : 65;
      const enemy:Enemy={g:model,home,networkId,hp,maxHp:hp,alive:true,lastAtk:0,windup:0,flash:0,wt:0,wa:0,animT:0,
        bodyMat:model.userData.bodyMat,parts:model.userData.parts,lunge:0,defeats:0,zen:home?.guard?30:20,respawnAt:0,slowUntil:0};
      enemies.push(enemy);
      return enemy;
    }
    if (!plaza) for(let i=0;i<8;i++) spawnEnemy();
    let boss: any=null;const bProj: any[]=[];let teleT=-1,teleX=0,teleZ=0;
    const arenaRing=new THREE.Mesh(new THREE.RingGeometry(14.4,15.2,64),GMAT(0xffcc33,{transparent:true,opacity:0.55,side:THREE.DoubleSide}));arenaRing.rotation.x=-Math.PI/2;arenaRing.position.y=0.06;arenaRing.visible=false;scene.add(arenaRing);
    const bossTele=new THREE.Mesh(new THREE.RingGeometry(2.6,3.2,32),GMAT(0xff3322,{transparent:true,opacity:0,side:THREE.DoubleSide}));bossTele.rotation.x=-Math.PI/2;bossTele.position.y=0.07;bossTele.visible=false;scene.add(bossTele);
    const bossMelee=new THREE.Mesh(new THREE.RingGeometry(4.25,4.75,36),GMAT(0xffaa61,{transparent:true,opacity:.7,side:THREE.DoubleSide}));
    bossMelee.rotation.x=-Math.PI/2;bossMelee.visible=false;scene.add(bossMelee);
    function summonBoss(idx:number,location:{x:number;z:number},rematch=false){
      const def=BOSSES[idx],bg=def.build();
      bg.position.set(location.x,0,location.z);scene.add(bg);
      arenaRing.position.set(location.x,0.06,location.z);arenaRing.visible=true;
      const hp=plaza?regionalBossHealth(def.hp,G.level,G.equipped.arma?.atk??0,rematch):def.hp+G.level*45;
      boss={active:true,idx,location,rematch,g:bg,hp,maxHp:hp,phase:1,flash:0,atkTimer:2.1,lastMelee:clock.elapsedTime,meleeAt:0,nextBlast:true,
        nextHit:0,phaseReady:0,headY:bg.userData.headY,accent:def.accent,accentHex:def.accentHex,ud:bg.userData};
      addF(location.x,bg.userData.headY+1.5,location.z,def.name,def.accentHex,true);
    }
    function removeProjectile(index:number) {
      const [{mesh}]=bProj.splice(index,1);
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    function removeBoss(){
      if(!boss)return;
      scene.remove(boss.g);
      boss.g.traverse((object:THREE.Object3D)=>{
        if(!(object instanceof THREE.Mesh))return;
        object.geometry.dispose();
        for(const material of Array.isArray(object.material)?object.material:[object.material])material.dispose();
      });
      while (bProj.length) removeProjectile(bProj.length-1);
      arenaRing.visible=false;bossTele.visible=false;bossMelee.visible=false;teleT=-1;boss=null;slowUntil=0;
    }
    function spawnBProj(b: any, spread:number) {
      const m=new THREE.Mesh(SP(.42,8,8),GMAT(b.accent));
      m.position.set(b.g.position.x,1.15,b.g.position.z);
      const direction=Math.atan2(player.position.x-b.g.position.x,player.position.z-b.g.position.z)+spread;
      const speed=b.rematch?14:12;
      scene.add(m);
      bProj.push({mesh:m,vx:Math.sin(direction)*speed,vz:Math.cos(direction)*speed,t:3});
    }
    function hitBoss(rawDamage:number) {
      if (coop) return;
      if (!boss?.active) return;
      const now=clock.elapsedTime;
      if (now<boss.nextHit || now<boss.phaseReady) return;
      const crit=Math.random()<.15;
      const damage=crit?Math.round(rawDamage*1.55):rawDamage;
      const previous=boss.hp;
      const hit=regionalBossHit(previous,boss.maxHp,damage,boss.phase,boss.rematch,boss.idx);
      boss.hp=hit.hp;
      boss.nextHit=now+.16;
      boss.flash=1;
      playGameSound('strike',.93,.78);
      addF(boss.g.position.x,boss.headY,boss.g.position.z,String(previous-hit.hp),crit?'#ffcc33':'#fff',crit);
      if (hit.changedPhase) {
        boss.phase=2;
        boss.phaseReady=now+.9;
        boss.atkTimer=1.05;
        boss.meleeAt=0;bossMelee.visible=false;
        teleT=-1;bossTele.visible=false;
        while (bProj.length) removeProjectile(bProj.length-1);
        addF(boss.g.position.x,boss.headY+1,boss.g.position.z,'FASE 2!',boss.accentHex,true);
        playGameSound('slam',.72);
      }
      if (boss.hp<=0) defeatBoss();
    }
    function defeatBoss(){
      if(!boss)return;
      const {idx,g,headY,rematch}=boss;
      const reward=regionalBossReward(idx,rematch);
      G.exp+=reward.xp;G.zen+=reward.coins;
      if (rematch) {
        addF(g.position.x,headY,g.position.z,'REVANCHE VENCIDA!','#ffcc33',true);
        playGameSound('success');
        speakGuide(`Você venceu a revanche! Ganhou ${reward.coins} moedas.`);
        removeBoss();
        return;
      }
      addF(g.position.x,headY,g.position.z,'INSÍGNIA CONQUISTADA!','#ffcc33',true);
      regional=[...regional,idx];
      defeatedIdx=Math.max(defeatedIdx,idx);
      G.inventory=[...G.inventory,rollLoot(G.level+5,true),rollLoot(G.level+5,true)];
      playGameSound('success');
      if (idx===FORTRESS_BOSS) {
        speakGuide('Fortaleza conquistada! Você protegeu o mundo dos robôs.');
      } else if (portRings===port.rings.length) {
        const next=nextRegionalBoss({defeated:regional,runwayLit:true,towerRepaired:tower.stage==='done',lit:lairBeacons},player.position,pin);
        if (next>=0) pin=lairs[next].region;
        const remaining=4-countRegionalBadges(regional);
        speakGuide(remaining===0?'Você reuniu as quatro insígnias! A Fortaleza abriu.'
          :remaining===1?'Você ganhou uma insígnia! Falta só mais uma.'
          :`Você ganhou uma insígnia! Faltam ${remaining} para abrir a Fortaleza.`);
      } else speakGuide('Insígnia conquistada! Os equipamentos foram para a mochila.');
      removeBoss();
    }
    type LootDrop = {x:number; z:number; item:Item; mesh:THREE.Mesh; bobT:number};
    const lootDrops: LootDrop[]=[];
    function removeLoot(drop:LootDrop) {
      scene.remove(drop.mesh);
      drop.mesh.traverse(piece=>{
        if (!(piece instanceof THREE.Mesh)) return;
        piece.geometry.dispose();
        (piece.material as THREE.Material).dispose();
      });
    }
    function spawnLoot(x:number,z:number,lvl:number,patrol=false) {
      if (!patrol && Math.random()>0.4) return;
      const item=rollLoot(lvl,false), tint=item.rarityColor;
      const mesh=new THREE.Mesh(SP(.30,10,10),GMAT(tint));
      mesh.position.set(x,walkingHeight(x,z)+.55,z);
      const ring=new THREE.Mesh(new THREE.RingGeometry(.34,.40,18),GMAT(tint,{transparent:true,opacity:.5,side:THREE.DoubleSide}));
      ring.rotation.x=-Math.PI/2;
      ring.position.y=-.5;
      mesh.add(ring);
      scene.add(mesh);
      lootDrops.push({x,z,item,mesh,bobT:Math.random()*Math.PI*2});
      if (lootDrops.length>14) removeLoot(lootDrops.shift()!);
    }
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.8,1.1,28),GMAT(0x66ccff,{transparent:true,opacity:0.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);let ringT=-1;
    const powerFx=buildActionEffects(), jumpFx=buildActionEffects();
    scene.add(powerFx.root,jumpFx.root);
    const kit=actions[clsId];
    let slowUntil=0, airborneBoost=false, airMotion=0, specialPose=0, dashTime=0;
    const dashVector=new THREE.Vector2();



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
      if (coop) return;
      const last = progress.current;
      let point = last.world[sceneKey];
      const at = performance.now();
      const samplePosition = forcePosition || at-lastPositionTime >= 1800;
      if (samplePosition && grounded && !boss?.active && !enemies.some(e=>activeEnemy(e) && e.g.position.distanceToSquared(player.position)<36)) {
        lastPositionTime = at;
        if (Math.abs(player.position.x-point.x)+Math.abs(player.position.y-point.y)+Math.abs(player.position.z-point.z)>0.12) {
          point = {x:player.position.x,y:player.position.y,z:player.position.z};
        }
      }
      const m = last.missions;
      const zone = plaza ? last.currentZone : G.zoneId;
      if (last.world.wildFallsSeen === wildFallsSeen && last.world.sideQuests === sideProgress && last.world.lavaChestOpened === lavaChestOpened && last.world.lairBeacons === lairBeacons && last.world.portRings === portRings && last.world.tower === tower && last.world.explored === explored && last.world.portals === portals && last.world.pin === pin && last.world.returned === returned && last.world.scene === sceneKey && last.world.stage === plazaStage && last.world[sceneKey] === point &&
          m.kills === G.kills && m.items === G.items && m.currentIdx === G.missionIdx && m.visited.length === G.visitedZones.size &&
          last.currentZone === zone && G.level === last.level && G.exp === last.xp && G.zen === last.coins &&
          G.inventory === last.inventory && G.equipped.arma === last.equipped.arma &&
          G.equipped.armadura === last.equipped.armadura && defeatedIdx === last.bossProgress.defeatedIdx && regional===last.bossProgress.regional) return;
      const run: SavedRun = {
        level:G.level, xp:G.exp, coins:G.zen, inventory:G.inventory, equipped:{...G.equipped},
        bossProgress:{defeatedIdx,regional},currentZone:zone, missions:{...m,completed:[...G.completed],currentIdx:G.missionIdx,kills:G.kills,items:G.items,visited:[...G.visitedZones]},
        world:{...last.world,wildFallsSeen,sideQuests:sideProgress,lavaChestOpened,lairBeacons,portRings,tower,explored,portals,pin,returned,scene:sceneKey,stage:plazaStage,[sceneKey]:point},
      };
      progress.current = run;
      onProgress(run);
    }
    const floaters: any[]=[];const cds={s1:0,s2:0};
    let punchAnimation = 0;
    let stepDistance = 0, alternateStep = false;
    let shieldSeconds = 0, shieldImpact = 0;
    let punchSide = 1;
    let cameraYaw=0,viewYaw=0,followDelay=0,needsFollow=false,focusBlend=0,pitch=0.3,vy=0,grounded=true,frameN=0;
    const clock={elapsedTime:0},tmp=new THREE.Vector3(),camDesired=new THREE.Vector3(),camLook=new THREE.Vector3(),camAnchor=player.position.clone(),focusPosition=new THREE.Vector3(),focusTarget=new THREE.Vector3();
    const lerpA=(a: number,b: number,t: number)=>{let d=((b-a+Math.PI)%(Math.PI*2))-Math.PI;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;};
    const addF=(wx: number,wy: number,wz: number,txt: string,col: string,crit: boolean)=>{floaters.push({wx,wy,wz,born:clock.elapsedTime,text:txt,color:col,crit});if(floaters.length>28)floaters.shift();};
    const pFwd=()=>({x:Math.sin(player.rotation.y),z:Math.cos(player.rotation.y)});
    const curMission=()=>MISSION_LIST[G.missionIdx%MISSION_LIST.length];
    function checkMission() {
      const mission=curMission();
      const done=mission.type==='kill'?G.kills>=mission.target:mission.type==='item'?G.items>=mission.target:
        mission.type==='zone'?G.visitedZones.has(mission.target):G.zen>=mission.target;
      if (!done) return;
      const id='arena-'+(G.missionIdx%MISSION_LIST.length);
      if (!G.completed.has(id)) {
        G.exp+=Math.round(mission.rew.exp*.7);
        G.zen+=mission.rew.zen;
        addF(player.position.x,3.5,player.position.z,'MISSÃO! '+mission.rew.zen+' moedas','#ffcc33',true);
        G.completed.add(id);
      }
      G.missionIdx++;G.kills=0;G.items=0;
    }
    function hitEnemy(e: Enemy,dmg:number) {
      const crit=Math.random()<.15;
      if (crit) dmg=Math.round(dmg*1.8);
      e.hp-=dmg;e.flash=1;
      playGameSound('strike',.72);
      addF(e.g.position.x,e.g.position.y+2.9,e.g.position.z,String(dmg),crit?'#ffcc33':'#ffffff',crit);
      if (e.hp>0) return;
      e.alive=false;e.g.visible=false;e.respawnAt=clock.elapsedTime+(e.home?35:3)+Math.random()*2;
      const xp=patrolExperience(!!e.home?.guard,e.defeats>0);
      e.defeats++;
      G.exp+=xp;G.zen+=e.zen;G.kills++;
      addF(e.g.position.x,e.g.position.y+3.1,e.g.position.z,'+'+xp+' XP','#33ff99',false);
      spawnLoot(e.g.position.x,e.g.position.z,G.level,!!e.home);
      checkMission();
    }
    function doBasic(){
      playGameSound('swing',.62,punchSide===1?.96:1.08);
      punchSide *= -1;
      punchAnimation = 0.22;
      const forward=pFwd(), targets:number[]=[];
      for(const enemy of enemies){
        if(!activeEnemy(enemy)||Math.abs(player.position.y-enemy.g.position.y)>2.1)continue;
        const dx=enemy.g.position.x-player.position.x,dz=enemy.g.position.z-player.position.z;
        const distance=Math.hypot(dx,dz);
        if(distance>=3.1||(distance>=1.6&&(dx*forward.x+dz*forward.z)/distance<=.15))continue;
        if(enemy.networkId!==undefined)targets.push(enemy.networkId);
        else hitEnemy(enemy,Math.round((G.atk+(G.equipped.arma?.atk||0))*(.88+Math.random()*.3)));
      }
      const bossPosition=boss?.g.position;
      const hitBossInRange=!!boss?.active&&Math.hypot(player.position.x-bossPosition.x,player.position.z-bossPosition.z)<5&&
        Math.abs(player.position.y-bossPosition.y)<2.5;
      if(coop){
        if(hitBossInRange||targets.length)coopHit(coop.current,'punch',targets,hitBossInRange);
      }else if(hitBossInRange){
        hitBoss(Math.round((G.atk+(G.equipped.arma?.atk||0))*(.88+Math.random()*.3)));
      }
    }
    function activateShield(){
      if(cds.s1>0 || G.mp<hardheadShield.energy)return;
      G.mp-=hardheadShield.energy;
      cds.s1=hardheadShield.cooldown;
      shieldSeconds=hardheadShield.duration;
      playGameSound('shield');
      if(coop)coopHit(coop.current,'shield');
    }
    function receiveDamage(amount:number){
      const damage=hardheadDamage(amount,shieldSeconds);
      G.hp-=damage;
      if (!damage && shieldImpact<.4) {
        shieldImpact=1;
        playGameSound('block');
      } else if (damage) playGameSound('hurt',.75);
      addF(player.position.x,player.position.y+2.5,player.position.z,
        damage?String(damage):'Defendeu!',damage?'#ff6655':'#59ecff',false);
    }
    function usePower(slot:'s1'|'s2') {
      if(slot==='s1'&&defender){activateShield();return;}
      const attack=slot==='s1'?kit.first:kit.second;
      const cost=slot==='s1'?12:24;
      if(cds[slot]>0||G.mp<cost)return;
      cds[slot]=slot==='s1'?1.8:4.2;
      G.mp-=cost;
      specialPose=.48;
      const pos=player.position, heading=player.rotation.y, forward=pFwd();
      const inRange=(target:THREE.Vector3)=>inPowerRange(attack,target.x-pos.x,target.z-pos.z,forward.x,forward.z);
      const damage=Math.round(specialPower(G.atk,G.equipped.arma)*attack.strength);
      if(astronaut&&slot==='s1'){
        dashTime=.20;
        dashVector.set(forward.x,forward.z);
      }
      let visualReach=attack.reach;
      const hitBossInRange=!!boss?.active&&Math.abs(pos.y-boss.g.position.y)<3.8&&inRange(boss.g.position);
      const targets:number[]=[];
      if(hitBossInRange){
        if(attack.shape==='orb')visualReach=Math.hypot(boss.g.position.x-pos.x,boss.g.position.z-pos.z);
        if(attack.slow)slowUntil=clock.elapsedTime+attack.slow;
        if(!coop)hitBoss(damage);
      }
      for(const enemy of enemies){
        if(activeEnemy(enemy)&&Math.abs(pos.y-enemy.g.position.y)<3.5&&inRange(enemy.g.position)){
          if(enemy.networkId!==undefined)targets.push(enemy.networkId);
          else{
            if(attack.slow)enemy.slowUntil=clock.elapsedTime+attack.slow;
            hitEnemy(enemy,damage);
          }
        }
      }
      if(coop&&(hitBossInRange||targets.length))coopHit(coop.current,'power',targets,hitBossInRange);
      playPowerSound(attack.shape);
      powerFx.start(attack,pos,heading,visualReach);
    }

    const octx=overlayRef.current!.getContext('2d')!;
    const dpr=Math.min(window.devicePixelRatio,window.matchMedia('(pointer: coarse)').matches?1:2);
    const sizeOverlay=()=>{const o=overlayRef.current!;o.width=sizeRef.current.w*dpr;o.height=sizeRef.current.h*dpr;o.style.width=sizeRef.current.w+'px';o.style.height=sizeRef.current.h+'px';octx.setTransform(dpr,0,0,dpr,0,0);};
    sizeOverlay();
    let overlayPainted=false;
    function drawOverlay(now: number){
      const hasContent=!plaza || !!boss?.active || floaters.length>0 || enemies.some(activeEnemy);
      if (!hasContent && !overlayPainted) return;
      overlayPainted=hasContent;
      const Wp=sizeRef.current.w,Hp=sizeRef.current.h;octx.clearRect(0,0,Wp,Hp);
      for(const e of enemies){if(!activeEnemy(e))continue;tmp.set(e.g.position.x,e.g.position.y+3.1,e.g.position.z).project(camera);if(tmp.z>1)continue;const dpx=Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z);if(dpx>44)continue;const sx=(tmp.x*.5+.5)*Wp,sy=(-tmp.y*.5+.5)*Hp,bw=44,pct=Math.max(0,e.hp/e.maxHp);octx.fillStyle='rgba(0,0,0,0.55)';octx.fillRect(sx-bw/2-1,sy-4,bw+2,7);octx.fillStyle='#ff4444';octx.fillRect(sx-bw/2,sy-3,bw*pct,5);}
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
      const inp=inputRef.current;
      const exploring = !!adventure && plazaStage === 'lit';
      if (exploring && inp.pinRequest !== null) {pin=inp.pinRequest;inp.pinRequest=null;}
      const inventoryActions:InventoryAction[] = inp.inventoryActions.splice(0);
      for (const {type,uid} of inventoryActions) {
        const item = (G.inventory as Item[]).find(entry=>entry.uid===uid);
        if (!item) continue;
        G.inventory=(G.inventory as Item[]).filter(entry=>entry.uid!==uid);
        if (type==='equip') {
          const previous=G.equipped[item.slot];
          G.equipped[item.slot]=item;
          if (previous) G.inventory=[...G.inventory,previous];
          playGameSound('collect',.55);
        } else {
          G.zen+=Math.floor((item.atk+item.def)*6*(1+item.plus));
          playGameSound('collect',.68);
        }
      }
      if (inp.mapOpen || inp.readingTower || inp.panel) {
        if(coop?.current.pose)coop.current.pose.moving=false;
        previousFrame=0;
        batteryTarget=0;
        checkpoint();
        return;
      }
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
      const now=clock.elapsedTime,keys=inp.keys;
      const shared=coop?.current.room;
      if (shared) {
        if(shared.me.hp<G.hp)playGameSound('hurt',.75);
        G.hp=shared.me.hp;G.maxHp=100;
        for(const enemy of networkEnemies.values())enemy.g.visible=false;
        for(const npc of shared.patrols??[]){
          const home=patrolPoints[npc.id];
          if(!home)continue;
          let enemy=networkEnemies.get(npc.id);
          if(!enemy){
            enemy=spawnEnemy(home,npc.id);
            enemy.hp=npc.hp;enemy.networkStrike=npc.strike;
            networkEnemies.set(npc.id,enemy);
          }
          const pos=enemy.g.position;
          if(!enemy.alive||Math.hypot(pos.x-npc.x,pos.z-npc.z)>8)pos.set(npc.x,0,npc.z);
          const ease=1-Math.exp(-13*dt);
          pos.x+=(npc.x-pos.x)*ease;
          pos.z+=(npc.z-pos.z)*ease;
          pos.y=walkingHeight(pos.x,pos.z);
          enemy.g.rotation.y=lerpA(enemy.g.rotation.y,npc.yaw,ease);
          if(npc.hp<enemy.hp&&near(pos,26)){
            addF(pos.x,pos.y+2.9,pos.z,npc.hp?String(enemy.hp-npc.hp):'Patrulha derrotada!','#ffdf87',!npc.hp);
            playGameSound(npc.hp?'strike':'success',.65);
            if(!npc.hp&&near(pos,15))G.mp=Math.min(G.maxMp,G.mp+20);
            enemy.flash=1;
          }
          if(enemy.networkStrike!==npc.strike)enemy.lunge=1;
          enemy.networkStrike=npc.strike;
          enemy.flash=Math.max(0,enemy.flash-dt*4);
          enemy.lunge=Math.max(0,enemy.lunge-dt*3);
          enemy.bodyMat.emissiveIntensity=npc.windup?.55:enemy.flash*.9;
          enemy.animT+=npc.walking?dt:0;
          const sway=npc.walking?Math.sin(enemy.animT*10)*.48:0;
          enemy.parts.legL.rotation.x=sway;enemy.parts.legR.rotation.x=-sway;
          enemy.parts.armR.rotation.x=-enemy.lunge*1.6;
          enemy.hp=npc.hp;enemy.maxHp=npc.maxHp;
          enemy.alive=npc.hp>0;enemy.g.visible=enemy.alive;
        }
        const connected=coop!.current.connected;
        if (lastWarp!==shared.me.warp || (connected&&!hadConnection)) {
          lastWarp=shared.me.warp;
          player.position.set(shared.me.pos.x,shared.me.pos.y,shared.me.pos.z);
          camAnchor.copy(player.position);
          vy=0;grounded=true;jetTime=0;jetUsed=false;gliding=false;dashTime=0;
        }
        hadConnection=connected;
        if(shared.lit.length>lairBeacons.length){
          lairBeacons=shared.lit;
          playGameSound(shared.lit.length===2?'success':'collect');
        }
        if(boss&&(!shared.bossReady||boss.idx!==shared.bossId)){
          removeBoss();
          if(shared.stage==='won')playGameSound('success');
        }
        if(shared.bossReady&&!boss&&near(lairs[shared.bossId],90))summonBoss(shared.bossId,lairs[shared.bossId]);
        if(boss){boss.hp=shared.boss;boss.maxHp=shared.bossMax;boss.phase=shared.boss<=shared.bossMax/2?2:1;}
        bossTele.visible=!!shared.warning;
        if(shared.warning){
          bossTele.position.set(shared.warning.x,.07,shared.warning.z);
          (bossTele.material as THREE.MeshBasicMaterial).opacity=.44+.22*Math.sin(now*17);
        }
        partners?.update(shared.peers,now,dt);
      }

      if(exploring && grounded && inp.towerAction) {
        const action:'guide'|'chest'=inp.towerAction;
        if(near(quest[action],2.55)){
          const result=actAtTower(tower,action);
          tower=result.progress;
          G.zen+=result.coins;
          if(result.coins) {
            playGameSound('success');
            addF(player.position.x,player.position.y+2.8,player.position.z,'+'+result.coins+' moedas','#ffdb72',true);
            pin=port.region;
            speakGuide('Você ganhou '+result.coins+' moedas! O Porto Espacial está marcado no mapa.');
          }
          checkpoint(true);
        }
      }
      inp.towerAction=null;
      if (inp.startSideQuest && exploring && grounded && !boss) {
        const task=sideQuests.find(quest=>quest.id===inp.startSideQuest);
        if (task && sideProgress[task.id]===0 && near(task.guide,2.7)) {
          sideProgress={...sideProgress,[task.id]:1};
          checkpoint();
        }
      }
      inp.startSideQuest=null;
      const cacheAvailable=!coop && exploring && volcanicCacheUnlocked(lairBeacons,regional);
      if (inp.openVolcanicCache && cacheAvailable && !lavaChestOpened && !boss && grounded && near(volcanicCachePoint,2)) {
        lavaChestOpened=true;
        G.zen+=volcanicCacheReward;
        playGameSound('success');
        addF(volcanicCachePoint.x,2.1,volcanicCachePoint.z,volcanicCacheReward+' moedas','#ffdb72',true);
        speakGuide('Você achou o baú! Ganhou '+volcanicCacheReward+' moedas.');
        checkpoint(true);
      }
      inp.openVolcanicCache=false;
      if (inp.travel) {
        inp.travel=false;
        const from=portalAt(player.position.x,player.position.z);
        const to=from===4 || (pin!==from && portals.includes(pin)) ? pin : 4;
        if (exploring && grounded && from>=0 && to!==from && portals.includes(from) && portals.includes(to)) {
          const target=portalPoint(to);
          adventure!.update(target.x,target.z);
          player.position.set(target.x,adventure!.floor(target.x,target.z),target.z);
          stepDistance=0;
          playGameSound('portal');
          camAnchor.copy(player.position); vy=0;jetTime=0;jetUsed=false;gliding=false;airborneBoost=false;airMotion=0;dashTime=0;
          lastPositionTime=-Infinity;
        }
      }
      if(exploring&&!coop){
        const {x,z}=player.position;
        if(boss&&Math.hypot(x-boss.location.x,z-boss.location.z)>retreatRadius)removeBoss();
        const battles={defeated:regional,runwayLit:portRings===port.rings.length,towerRepaired:tower.stage==='done',lit:lairBeacons};
        const encounter=regionalEncounter(x,z,battles);
        if (!boss && inp.rematch && grounded) {
          const replay=regionalRematchAt(x,z,regional);
          if (replay>=0) summonBoss(replay,lairs[replay],true);
        }
        if(!boss&&encounter>=0)summonBoss(encounter,lairs[encounter]);
        markers?.update(x,z,battles,now);
        for (const patrol of patrols) {
          if (!spawnedPatrols.has(patrol) && Math.hypot(x-patrol.x,z-patrol.z)<62) {
            spawnEnemy(patrol);
            spawnedPatrols.add(patrol);
          }
        }
      }else{
        markers?.update(0,0);
      }
      inp.rematch=false;
      const punches = inp.punches;
      inp.punches = 0;
      if (!plaza || exploring) for (let punch = 0; punch < punches; punch++) doBasic();
      if((!plaza || exploring)&&(inp.skill1||keys['k']))usePower('s1');
      inp.skill1=false;
      if((!plaza || exploring)&&(inp.skill2||keys['l']))usePower('s2');
      inp.skill2=false;
      specialPose=Math.max(0,specialPose-dt);
      powerFx.update(dt);jumpFx.update(dt);
      shieldSeconds=Math.max(0,shieldSeconds-dt);
      shieldImpact=Math.max(0,shieldImpact-dt*4.5);
      punchAnimation=Math.max(0,punchAnimation-dt);cds.s1=Math.max(0,cds.s1-dt);cds.s2=Math.max(0,cds.s2-dt);
      G.mp=Math.min(G.maxMp,G.mp+G.maxMp*0.07*dt);if(!coop&&!boss?.active)G.hp=Math.min(G.maxHp,G.hp+G.maxHp*0.012*dt);
      if (plaza) {
        const near = Math.hypot(player.position.x - plaza.npc.x, player.position.z - plaza.npc.z) < 2.7;
        if (inp.interact && near && grounded && (plazaStage === 'arrival' || plazaStage === 'return')) talking = true;
        if (inp.continueDialogue && talking) {
          plazaStage = plazaStage === 'arrival' ? 'cell' : 'lit';
          if (plazaStage==='lit') playGameSound('success');
          talking = false;
        }
        inp.interact = false;
        inp.continueDialogue = false;
      }
      let mx2=inp.mx,my2=inp.my;if(keys['w'])my2=-1;if(keys['s'])my2=1;if(keys['a'])mx2=-1;if(keys['d'])mx2=1;
      const celebrating = !coop && plazaMode && plazaStage === 'lit' && !inp.dismissedCelebration;
      if (talking || celebrating || inp.mapOpen || (coop&&!coop.current.connected)) {
        mx2 = my2 = 0;
        inp.jump = 0;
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
      const running = inp.sprint || keys['shift'] || ((astronaut || (clsId==='espinhoso' && !boss)) && Math.hypot(inp.mx, inp.my) > 0.84);
      const airborneCarry=grounded?0:kit.air.carry*airMotion;
      const movementSpeed = gliding ? 14 : ((running ? kit.run : 6.4)+airborneCarry)*THREE.MathUtils.clamp(len,0,1);
      if (moving) {
        dx /= len;
        dz /= len;
        player.rotation.y = lerpA(player.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-dt * 19));
      }
      const dashing=dashTime>0&&!talking&&!celebrating;
      dashTime=Math.max(0,dashTime-dt);
      const moveX=dashing?dashVector.x*16*dt:moving?dx*movementSpeed*dt:0;
      const moveZ=dashing?dashVector.y*16*dt:moving?dz*movementSpeed*dt:0;
      const jumpRequests=Math.min(2,inp.jump);
      inp.jump=0;
      for (let press=0;press<jumpRequests;press++) {
        if (grounded) {
          vy = 8.4;
          playGameSound('jump',.70);
          airborneBoost=false;
          grounded = false;
        } else if (astronaut && !jetUsed) {
          jetUsed = true;
          jetTime = 0.55;
          playGameSound('jet',.66);
          vy = Math.max(vy, kit.air.lift);
        } else if (astronaut && exploring) {
          gliding=!gliding;inp.cancelGlide=!gliding;jetTime=0;
        } else if (!astronaut && !airborneBoost) {
          airborneBoost=true;
          airMotion=1;
          playPowerSound(kit.air.shape);
          vy=launchSpeed(vy,kit.air.lift);
          jumpFx.start(kit.air,player.position,player.rotation.y);
        }
      }
      const thrust = jetTime > 0;
      jetTime = Math.max(0, jetTime - dt);
      landing = Math.max(0, landing - dt * 4.5);
      vy = thrust ? Math.min(8, vy + 11 * dt) : vy - 22 * dt;
      if (exploring && jetUsed && jetTime===0 && vy<0 && !inp.cancelGlide) gliding=true;
      if (gliding) vy=Math.max(vy,-1.9);
      if (airMotion>0 && vy<0 && kit.air.brake>0) vy=Math.max(vy,-(7-4*airMotion*kit.air.brake));
      airMotion=Math.max(0,airMotion-dt*(kit.air.brake>0 ? 1.2 : 2.6));
      const wasGrounded = grounded;
      const previousX = player.position.x, previousZ = player.position.z;
      const impactSpeed = -vy;
      let fellIntoLava=false;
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
          const {x,z}=player.position;
          if (contact==='floor') lavaBank=lavaShoreReached(x)??lavaBank;
          if (now>=nextLavaSound) {
            const distance=lavaAudibleDistance(x,z);
            if (distance<24) {
              playGameSound('lavaAmbience',.32*(1-distance/29));
              nextLavaSound=now+1.5+distance*.025;
            }
          }
          if (touchesLava(player.position.x,player.position.y,player.position.z)) {
            fellIntoLava=true;
            playGameSound('lava');
            const bank=lavaBanks[lavaBank];
            player.position.set(bank.x,walkingHeight(bank.x,bank.z),bank.z);
            camAnchor.copy(player.position);
            player.rotation.y=lavaBank==='west'?Math.PI/2:-Math.PI/2;
            viewYaw=cameraYaw=-player.rotation.y;
            needsFollow=false;
            contact='floor';
            dashTime=0;
            lastPositionTime=-Infinity;
            addF(bank.x,2.9,bank.z,'Siga as luzes da ponte!','#ffba6b',true);
            if(coop)coop.current.recover={x:bank.x,y:0,z:bank.z,yaw:player.rotation.y,moving:false};
          }
          const region=String(regionAt(player.position.x,player.position.z));
          if(!explored.includes(region)) explored=[...explored,region];
          nearPortal=portalAt(player.position.x,player.position.z);
          if(contact!=='floor' || Math.abs(player.position.y-adventure!.floor(player.position.x,player.position.z))>2) nearPortal=-1;
          if(nearPortal>=0 && !portals.includes(nearPortal)) {
            portals=[...portals,nearPortal];
            playGameSound('portal',.75);
            addF(player.position.x,player.position.y+3.2,player.position.z,'Portal aceso!', '#ffdb72',true);
            if(nearPortal===1) {
              speakGuide('Você encontrou a Torre do Tempo! Siga a seta para falar com o Tico.');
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
        if (!wasGrounded) {
          landing = 1;
          if (!fellIntoLava && impactSpeed>2.5) playGameSound('land',Math.min(.85,.35+impactSpeed*.035));
        }
        lastSupportY=player.position.y;
        airborneBoost=false;airMotion=0;
        jetUsed = false; gliding=false;inp.cancelGlide=false;
        jetTime = 0;
      }
      const walked = Math.hypot(player.position.x-previousX,player.position.z-previousZ);
      const rolling=clsId==='espinhoso'&&running&&!boss;
      if (grounded && wasGrounded && !fellIntoLava && !dashing && !rolling && moving && walked>.01) {
        stepDistance+=walked;
        const stride=running?2.05:1.82;
        if (stepDistance>=stride) {
          stepDistance-=stride;
          alternateStep=!alternateStep;
          const {x,y,z}=player.position;
          const bridge=bridgeFloor(x,z)>0||lavaBridgeFloor(x,z)>0;
          const plazaStone=y>.18||Math.hypot(x,z*13/17)<13;
          const stone=!plaza||plazaStone||onTowerTrail(x,z)||regionAt(x,z)===5;
          playGameSound(bridge?'bridge':stone?'stone':'grass',running?.82:.58,(running?1.06:1)*(alternateStep?.96:1.07));
        }
      } else stepDistance=0;
      if (plaza) {
        if (plazaStage === 'cell' && Math.hypot(player.position.x - plaza.cell.position.x, player.position.z - plaza.cell.position.z) < 1.3
          && Math.abs(player.position.y + 0.95 - plaza.cell.position.y) < 0.85) {
          plazaStage = 'return';
          playGameSound('collect');
        }
        if (!coop && exploring && grounded && !fellIntoLava) {
          const task=lairMissions.find(mission=>mission.region===regionAt(player.position.x,player.position.z)&&
            !regional.includes(mission.boss));
          const beacon=task?.beacons.find(point=>!lairBeacons.includes(point.id)&&near(point,1.18));
          if (task && beacon) {
            lairBeacons=[...lairBeacons,beacon.id];
            const complete=missionCleared(task,lairBeacons);
            playGameSound(complete?'success':'collect');
            addF(beacon.x,2.4,beacon.z,complete?'CHEFÃO LIBERADO!':'ACESO!', '#ffe496',true);
            if (complete) {pin=task.region;speakGuide(task.unlocked);}
            else if (task.boss===0) speakGuide('Primeiro farol aceso! Siga as luzes azuis da ponte até o outro.');
          }
        }
        if (exploring && grounded && !fellIntoLava && !boss) {
          for (const task of sideQuests) {
            const step=sideProgress[task.id];
            const point=task.points[step-1];
            if (!point || !near(point,1.45)) continue;
            const complete=step===task.points.length;
            sideProgress={...sideProgress,[task.id]:step+1};
            if (complete) {
              G.zen+=task.reward;
              playGameSound('success');
              addF(point.x,player.position.y+2.4,point.z,task.reward+' moedas','#ffdf8f',true);
              speakGuide(task.complete);
            } else {
              playGameSound('collect');
              addF(point.x,player.position.y+2.4,point.z,step+'/'+task.points.length,'#ffdf8f',false);
            }
            checkpoint();
          }
        }
        if (exploring) {
          const distance=Math.hypot(player.position.x-wildLookout.x,player.position.z-wildLookout.z);
          if (distance<22 && now>=nextWaterfallSound) {
            playGameSound('waterfall',.24*(1-distance/24));
            nextWaterfallSound=now+1.4;
          }
          if (!wildFallsSeen && grounded && distance<3.4) {
            wildFallsSeen=true;
            playGameSound('collect',.65);
            addF(wildLookout.x,player.position.y+3,wildLookout.z,'Cachoeira das Folhas', '#a2ffe0',false);
            checkpoint(true);
          }
        }
        wildFalls?.update(player.position.x,player.position.z,now,exploring);
        sideMarkers?.update(sideProgress,now,player.position.x,player.position.z);
        regionalBeacons?.update(player.position.x,player.position.z,lairBeacons,exploring,now);
        if(exploring && tower.stage==='collect'){
          const gear=quest.gears.findIndex((point,i)=>!tower.gears.includes(i)&&near(point,1.4));
          if(gear>=0){
            tower=collectGear(tower,gear);
            playGameSound('collect');
            addF(player.position.x,2.5,player.position.z,tower.gears.length+'/'+quest.gears.length,'#ffdb72',true);
            if(tower.stage==='turnIn')speakGuide('Três engrenagens! Volte para o Tico.');
          }
        }
        const atPort=exploring&&regionAt(player.position.x,player.position.z)===port.region&&tower.stage==='done';
        if(atPort&&!enteredPort&&portRings===0)speakGuide(port.instructions);
        enteredPort=atPort;
        const ring=port.rings[portRings];
        if(atPort&&(jetUsed||airborneBoost)&&ring&&crossesFlightRing(lastPortPosition,player.position,ring)){
          portRings++;
          playGameSound(portRings===port.rings.length?'success':'collect');
          addF(ring.x,ring.y+1.2,ring.z,portRings+'/'+port.rings.length,'#44f7c5',true);
          if(portRings===port.rings.length){
            G.zen+=port.reward;
            const next=nextRegionalBoss({defeated:regional,runwayLit:true,towerRepaired:true,lit:lairBeacons},player.position,pin);
            if (next>=0) pin=lairs[next].region;
            const destination=next===PORT_BOSS?' Siga a seta até o Rei dos Raios.':' Siga a seta para continuar.';
            speakGuide('Pista acesa! Você ganhou '+port.reward+' moedas.'+(next>=0?destination:''));
          }else{
            speakGuide('Anel aceso! Pouse antes de saltar para o próximo.');
          }
        }
        portScene?.update(portRings,now,atPort);
        towerScene?.update(tower,now,exploring&&regionAt(player.position.x,player.position.z)===1);
        lagoon?.update(now);
        lava?.update(player.position.x,player.position.z,now);
        volcanicCache?.update(lavaChestOpened,now,cacheAvailable &&
          Math.hypot(player.position.x-volcanicCachePoint.x,player.position.z-volcanicCachePoint.z)<32);
        adventure?.animate(now);
        plaza.update(now, plazaStage);
      } else {
        player.position.x=Math.max(-70,Math.min(70,player.position.x));player.position.z=Math.max(-70,Math.min(70,player.position.z));
        for(const o of obstacles){const ox=player.position.x-o.x,oz=player.position.z-o.z,d=Math.hypot(ox,oz),min=o.r+0.72;if(d<min&&d>0.001){player.position.x+=ox/d*(min-d);player.position.z+=oz/d*(min-d);}}
      }
      if(coop){
        player.position.x=THREE.MathUtils.clamp(player.position.x,-449.5,449.5);
        player.position.z=THREE.MathUtils.clamp(player.position.z,-449.5,449.5);
        coop.current.pose={x:player.position.x,y:player.position.y,z:player.position.z,yaw:player.rotation.y,moving};
      }
      const cz=getZoneAt(player.position.x,player.position.z);
      if(!plaza && cz.id!==G.zoneId){G.zoneId=cz.id;G.visitedZones.add(cz.id);addF(player.position.x,3.4,player.position.z,cz.name,cz.color,false);(scene.fog as THREE.FogExp2).color.setHex(cz.fog);hemi.color.setHex(cz.amb);checkMission();}
      const driving=clsId==='espinhoso' && moving && running && grounded && !boss;
      model.animate({dt,time:now,speed:moving ? movementSpeed/10 : 0,grounded,landing,
        punch:punchSide*punchAnimation/0.22,special:specialPose/.48,
        shieldSeconds,shieldImpact,running,thrust,rising:vy>0,gliding,airMotion,
        driving});
      const terrain=exploring?walkingHeight(player.position.x,player.position.z):0;
      const support=grounded||Math.abs(lastSupportY-terrain)<.15?lastSupportY:terrain;
      contactShadow.update(player.position,support,player.rotation.y,driving);

      let enemyNearby = false;
      for (const e of enemies) {
        const p = e.g.position;
        if(e.networkId!==undefined){
          enemyNearby ||= activeEnemy(e)&&near(p,13);
          continue;
        }
        const homeDistance = e.home ? Math.hypot(player.position.x-e.home.x,player.position.z-e.home.z) : 0;
        e.g.visible = e.alive && homeDistance < 62;
        if (homeDistance >= 62) continue;
        const stats=patrolStats(G.level,!!e.home?.guard);
        if (!e.alive) {
          if (now>=e.respawnAt && (!e.home || homeDistance>10)) {
            const {x,z}=e.home ?? arenaPoint(18);
            p.set(x,e.home?walkingHeight(x,z):0,z);
            e.maxHp=e.home?stats.hp:e.maxHp;
            e.hp=e.maxHp;e.alive=true;e.lastAtk=now;e.windup=0;
          }
          continue;
        }
        if (e.flash>0) {
          e.flash=Math.max(0,e.flash-dt*4);
          e.bodyMat.emissiveIntensity=e.flash*.9;
        }
        const dx=player.position.x-p.x,dz=player.position.z-p.z,dist=Math.hypot(dx,dz);
        const canReach=Math.abs(player.position.y-p.y)<1.8;
        let moveX=0,moveZ=0;
        if (homeDistance < 20 && dist < (e.home?11:22)) {
          enemyNearby ||= dist < 10;
          e.g.rotation.y=lerpA(e.g.rotation.y,Math.atan2(dx,dz),0.2);
          if (e.windup>0) {
            e.windup-=dt*(now<e.slowUntil?.45:1);
            e.bodyMat.emissiveIntensity=.38;
            if (e.windup<=0) {
              e.lunge=1;
              e.bodyMat.emissiveIntensity=0;
              if (canReach && dist<=stats.range+.2) {
                receiveDamage(combatDamage(stats.damage,G.def+(G.equipped.armadura?.def||0)));
              }
            }
          } else if (dist>stats.range-.2) {
            const step=stats.speed*dt*(now<e.slowUntil?.24:1);
            moveX=dx/dist*step;moveZ=dz/dist*step;
          } else if (canReach && now-e.lastAtk>stats.interval) {
            e.lastAtk=now;e.windup=e.home?.guard?.50:.34;
          }
        } else if (e.home) {
          e.windup=0;
          e.bodyMat.emissiveIntensity=e.flash*.9;
          const dx=e.home.x-p.x,dz=e.home.z-p.z,distance=Math.hypot(dx,dz);
          if (distance>0.2) {
            const step=Math.min(1.9*dt,distance);
            moveX=dx/distance*step;moveZ=dz/distance*step;
            e.g.rotation.y=lerpA(e.g.rotation.y,Math.atan2(dx,dz),0.2);
          }
        } else {
          e.wt-=dt;
          if (e.wt<=0) {e.wa=Math.random()*6.28;e.wt=1+Math.random()*2;}
          moveX=Math.cos(e.wa)*1.4*dt;moveZ=Math.sin(e.wa)*1.4*dt;
        }
        if (e.home && plaza && adventure) {
          if (!touchesLava(p.x+moveX,walkingHeight(p.x+moveX,p.z+moveZ),p.z+moveZ)) {
            moveInPlaza(p,moveX,-0.16,moveZ,plaza.solids,walkingHeight,adventure.solids);
          }
        } else {
          p.x=THREE.MathUtils.clamp(p.x+moveX,-70,70);
          p.z=THREE.MathUtils.clamp(p.z+moveZ,-70,70);
        }
        const walking=moveX!==0||moveZ!==0;
        e.animT+=walking?dt:0;
        const sway=walking?Math.sin(e.animT*10)*.48:0;
        e.parts.legL.rotation.x=sway;e.parts.legR.rotation.x=-sway;
        e.lunge=Math.max(0,e.lunge-dt*3);e.parts.armR.rotation.x=-e.lunge*1.6;
      }
      if(!coop&&boss&&boss.active){const b=boss,ud=b.ud||{};const bossStep=now<slowUntil?dt*.24:dt;if(b.flash>0){b.flash=Math.max(0,b.flash-dt*4);}
        const dxp=player.position.x-b.g.position.x,dzp=player.position.z-b.g.position.z,dp=Math.hypot(dxp,dzp)||1;
        b.g.rotation.y=lerpA(b.g.rotation.y,Math.atan2(dxp,dzp),0.05);
        const bspd=(b.phase===2?4.45:3.15)*(b.rematch?1.12:1);if(dp>3.85&&!b.meleeAt){b.g.position.x+=dxp/dp*bspd*bossStep;b.g.position.z+=dzp/dp*bspd*bossStep;}
        const lx=b.g.position.x-b.location.x,lz=b.g.position.z-b.location.z;
        const ar=Math.hypot(lx,lz);
        if(ar>13){b.g.position.x=b.location.x+lx*13/ar;b.g.position.z=b.location.z+lz*13/ar;}
        if(ud.wingsL){ud.wingsL.rotation.z=0.5+Math.sin(now*4)*0.45;ud.wingsR.rotation.z=-0.5-Math.sin(now*4)*0.45;}
        if(ud.hover)b.g.position.y=0.4+Math.sin(now*1.5)*0.4;
        if(ud.clockHands){ud.clockHands[0].rotation.z-=dt*1.4;ud.clockHands[1].rotation.z-=dt*0.5;}
        if(ud.crown)ud.crown.rotation.y+=dt*1.0;
        if(ud.core)ud.core.scale.setScalar(1+Math.sin(now*6)*0.14);
        if (now>=b.phaseReady && !bossTele.visible) {
          if (b.meleeAt && now>=b.meleeAt) {
            bossMelee.visible=false;
            b.meleeAt=0;b.lastMelee=now;
            if (dp<4.75 && player.position.y-b.g.position.y<1.35) {
              receiveDamage(regionalBossDamage('melee',b.idx,b.phase,b.rematch,G.level,G.maxHp,G.def+(G.equipped.armadura?.def||0)));
            }
          } else if (!b.meleeAt && dp<4.5 && now-b.lastMelee>(b.phase===2?1.8:2.4)) {
            b.meleeAt=now+.68;
            bossMelee.position.set(b.g.position.x,.075,b.g.position.z);
            bossMelee.visible=true;
          }
          b.atkTimer-=bossStep;
          if (b.atkTimer<=0 && !b.meleeAt) {
            b.atkTimer=(b.phase===2?2.05:2.9)*(b.rematch?.86:1);
            if (b.nextBlast) {
              teleX=player.position.x;teleZ=player.position.z;teleT=now;
              bossTele.position.set(teleX,.07,teleZ);bossTele.visible=true;
            } else {
              spawnBProj(b,0);
              if (b.phase===2) {spawnBProj(b,-.26);spawnBProj(b,.26);}
            }
            b.nextBlast=!b.nextBlast;
          }
        }
      }
      if (teleT>=0 && boss?.active) {
        const t=(now-teleT)/.8;
        (bossTele.material as THREE.MeshBasicMaterial).opacity=.38+.30*(.5+.5*Math.sin(t*Math.PI*4));
        if (t>=1) {
          bossTele.visible=false;teleT=-1;
          if (Math.hypot(player.position.x-teleX,player.position.z-teleZ)<3.4 && player.position.y<1.55) {
            receiveDamage(regionalBossDamage('blast',boss.idx,boss.phase,boss.rematch,G.level,G.maxHp,G.def+(G.equipped.armadura?.def||0)));
          }
          ring.position.set(teleX,.1,teleZ);ring.visible=true;ringT=now;
        }
      }
      for (let i=bProj.length-1;i>=0;i--) {
        const p=bProj[i];
        p.mesh.position.x+=p.vx*dt;p.mesh.position.z+=p.vz*dt;p.t-=dt;
        const hit=Math.abs(player.position.y+.8-p.mesh.position.y)<1.1 &&
          Math.hypot(player.position.x-p.mesh.position.x,player.position.z-p.mesh.position.z)<1.3;
        if (hit && boss?.active) {
          receiveDamage(regionalBossDamage('projectile',boss.idx,boss.phase,boss.rematch,G.level,G.maxHp,G.def+(G.equipped.armadura?.def||0)));
        }
        if (hit || p.t<=0) removeProjectile(i);
      }
      for(let i=lootDrops.length-1;i>=0;i--){const ld=lootDrops[i];ld.bobT+=dt*2;ld.mesh.position.y=walkingHeight(ld.x,ld.z)+0.55+Math.sin(ld.bobT)*0.15;ld.mesh.rotation.y+=dt*1.4;const pd=Math.hypot(player.position.x-ld.x,player.position.z-ld.z);if (pd < 1.8 && Math.abs(player.position.y-ld.mesh.position.y)<2 && G.inventory.length < BAG_CAPACITY) {
        removeLoot(ld);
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
        playGameSound('collect');
        const bonus = attack ? `+${specialBonus(item)} Especial` : `+${item.def} Defesa`;
        addF(ld.x, 1.8, ld.z, item.name, item.rarityHex, false);
        addF(ld.x, 2.55, ld.z, bonus, item.rarityHex, true);
        checkMission();
      }}
      if(ringT>=0){const t=(now-ringT)/0.42;if(t>=1){ring.visible=false;ringT=-1;}else{ring.scale.setScalar(1+t*5.8);(ring.material as THREE.MeshBasicMaterial).opacity=0.85*(1-t);}}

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
      if (trail) nearbyResident=trail.update(player.position.x,player.position.y,player.position.z,exploring,now);
      const activeSide=sideQuests.find(task=>{
        const point=task.points[sideProgress[task.id]-1];
        return point && Math.hypot(player.position.x-point.x,player.position.z-point.z)<36;
      });
      const sideGuide:JourneyGuide|undefined=activeSide && {
        target:activeSide.points[sideProgress[activeSide.id]-1],
        icon:activeSide.icon,label:activeSide.title,cue:true,
        steps:{current:sideProgress[activeSide.id]-1,total:activeSide.points.length},
      };
      const wildGuideGoal:JourneyGuide|null=exploring && sideProgress.cascata===0 &&
        (pin===wildRegion || regionAt(player.position.x,player.position.z)===wildRegion)
        ? {target:wildGuide,icon:'leaf',label:'Fale com a Iara',cue:true}
        : null;
      const sharedBoss=shared&&lairs[shared.bossId];
      const sharedTask=shared&&lairMissions.find(task=>task.boss===shared.bossId);
      const coopTarget=shared&&sharedTask?.beacons.find(beacon=>!shared.lit.includes(beacon.id));
      const coopGuide:JourneyGuide|null=shared ? (shared.stage==='won'
        ? {target:player.position,icon:'trophy',label:'Vitória! Escolham um destino no mapa',cue:false,direction:false}
        : coopTarget&&sharedTask
          ? {target:shared.bossId===0?lavaCrossingTarget(player.position,coopTarget):coopTarget,
            icon:sharedTask.icon,label:shared.bossId===0?'Acendam os dois faróis':sharedTask.label,cue:true,
            steps:{current:sharedTask.beacons.filter(beacon=>shared.lit.includes(beacon.id)).length,total:sharedTask.beacons.length}}
          : sharedBoss
            ? {target:sharedBoss,icon:'swords',label:'Derrotem o '+sharedBoss.boss,cue:true}
            : null) : null;
      const guide=shared?coopGuide:plaza&&!celebrating&&!boss?.active
        ? sideGuide ?? wildGuideGoal ?? guideJourney({stage:plazaStage,tower,portRings,pin,lairBeacons,defeated:regional},player.position,plaza.npc)
        : null;
      if (objectiveHalo) {
        objectiveHalo.visible=!!(guide?.cue && !talking &&
          Math.hypot(player.position.x-guide.target.x,player.position.z-guide.target.z)<32);
        if (objectiveHalo.visible && guide) {
          const {x,z}=guide.target;
          objectiveHalo.position.set(x,walkingHeight(x,z)+.069,z);
          objectiveHalo.scale.setScalar(1+.19*Math.sin(now*4));
        }
      }
      checkpoint();
      renderer.render(scene,camera);
      if (debug && timestamp>=reportAt) {
        debugReport=display.report(exploring?regionNames[regionAt(player.position.x,player.position.z)]:plaza?'Praça do Farol':cz.name);
        reportAt=timestamp+700;
      }
      drawOverlay(now);
      if(frameN%6===0){const m=curMission();let mp_=0;if(m.type==='kill')mp_=Math.min(G.kills,m.target);else if(m.type==='item')mp_=Math.min(G.items,m.target);else if(m.type==='zone')mp_=G.visitedZones.has(m.target)?1:0;else if(m.type==='zen')mp_=Math.min(G.zen,m.target);
        hudRef.current={debugReport,hp:G.hp,maxHp:G.maxHp,mp:G.mp,maxMp:G.maxMp,level:G.level,exp:G.exp,expNeed:expNeed(G.level),zen:progress.current.coins,zoneName:cz.name,zoneColor:cz.color,mission:{text:m.text,progress:mp_,target:m.type==='zone'?1:m.target},cds:{...cds},ready:{s1:G.mp>=12,s2:G.mp>=24},inventory:[...G.inventory],equipped:{...G.equipped},enemyNearby,shieldSeconds,bossActive:!!(boss&&boss.active),bossHp:boss?.hp,bossMaxHp:boss?.maxHp,activeBossId:boss?.idx,bossIdx:G.bossIdx};}
      if (plaza && hudRef.current) {
        hudRef.current.plaza = {
          stage: plazaStage, x:player.position.x,z:player.position.z,regionalGuide:exploring&&grounded?regionalGuides.findIndex(guide=>near(guide,2.5)):-1,nearPortal,nearGuide:exploring&&grounded&&near(quest.guide,2.55),nearChest:exploring&&grounded&&near(quest.chest,2.55),airborne:!grounded,airSpent:jetUsed||airborneBoost,
          talking,resident:grounded?nearbyResident:-1,
          nearVolcanicCache:cacheAvailable&&!lavaChestOpened&&!boss&&grounded&&near(volcanicCachePoint,2),
          rematch:exploring&&grounded&&!boss?regionalRematchAt(player.position.x,player.position.z,regional):-1,
          guide,guideHeading:guide?getGuideHeading(player.position,guide.target,viewYaw):null,
          nearFriends:!coop && grounded && near(friendsTerminalPoint,2.45),
          canTalk: !coop && grounded && Math.hypot(player.position.x - plaza.npc.x, player.position.z - plaza.npc.z) < 2.7,
        };
      }
      while(floaters.length&&now-floaters[0].born>0.95)floaters.shift();
    };
    raf=requestAnimationFrame(loop);
    const pause = () => {
      checkpoint(true);
      Object.assign(inputRef.current,{keys:{},mx:0,my:0,lookDX:0,lookDY:0,looking:false,
        punches:0,jump:0,skill1:false,skill2:false,interact:false,continueDialogue:false,openVolcanicCache:false});
      previousFrame=0; batteryTarget=0; display.reset();
      if (canNarrate()) window.speechSynthesis.cancel();
    };
    const visibility = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('pagehide',pause);
    const onResize=()=>{const w=mount.clientWidth,h=mount.clientHeight;sizeRef.current={w,h};camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);sizeOverlay();};
    window.addEventListener('resize',onResize);
    return()=>{cancelAnimationFrame(raf);checkpoint(true);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pause);window.removeEventListener('resize',onResize);if(adventure){scene.remove(adventure.root);adventure.dispose();}renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose();if((o as THREE.Mesh).geometry)(o as THREE.Mesh).geometry?.dispose?.();if((o as THREE.Mesh).material){const mm=(o as THREE.Mesh).material;(Array.isArray(mm)?mm:[mm]).forEach((x: any)=>{x.map?.dispose?.();x.dispose?.();})}});if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);};
  },[clsId,inputRef,hudRef,overlayRef,sizeRef,qualityRef,plazaMode,progress,onProgress,coop]);
  return <div ref={mountRef} style={{position:'absolute',inset:0}}/>;
}

function Controls({inputRef,hud,clsId,plazaMode,exploring}: {plazaMode: boolean, exploring:boolean, inputRef: React.MutableRefObject<any>, hud: any, clsId: ClassId}){
  const baseRef=useRef<HTMLDivElement>(null);const[knob,setKnob]=useState({x:0,y:0});const joyId=useRef<number|null>(null);
  const jS=(e: React.PointerEvent)=>{if(joyId.current!==null)return;(e.currentTarget as Element).setPointerCapture(e.pointerId);joyId.current=e.pointerId;jM(e);};
  const jM=(e: React.PointerEvent)=>{if(joyId.current!==e.pointerId)return;const r=baseRef.current!.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=r.width/2,d=Math.hypot(dx,dy);if(d>max){dx=dx/d*max;dy=dy/d*max;}setKnob({x:dx,y:dy});inputRef.current.mx=dx/max;inputRef.current.my=dy/max;};
  const jE=(e: React.PointerEvent)=>{if(joyId.current!==e.pointerId)return;joyId.current=null;setKnob({x:0,y:0});inputRef.current.mx=0;inputRef.current.my=0;};
  const lkId=useRef<number|null>(null),lkLast=useRef({x:0,y:0});
  const lS=(e: React.PointerEvent)=>{if(lkId.current!==null)return;inputRef.current.looking=true;(e.currentTarget as Element).setPointerCapture(e.pointerId);lkId.current=e.pointerId;lkLast.current={x:e.clientX,y:e.clientY};};
  const lM=(e: React.PointerEvent)=>{if(lkId.current!==e.pointerId)return;inputRef.current.lookDX+=e.clientX-lkLast.current.x;inputRef.current.lookDY+=e.clientY-lkLast.current.y;lkLast.current={x:e.clientX,y:e.clientY};};
  const lE=(e: React.PointerEvent)=>{if(lkId.current!==e.pointerId)return;lkId.current=null;inputRef.current.looking=false;};
  const [sprint,setSprint]=useState(false);
  useEffect(()=>()=>{
    inputRef.current.sprint=false;
    inputRef.current.mx=inputRef.current.my=0;
    inputRef.current.looking=false;
  },[inputRef]);
  const kit=actions[clsId];const cds=hud?.cds||{};
  const fighting=exploring||!plazaMode;
  const airReady=hud?.plaza?.airborne&&!hud.plaza.airSpent;
  const airIcon=clsId==='ostronauti'||airReady ? kit.air.icon : 'up';
  const isDefender=clsId==='cabecaDura';
  const shieldActive=isDefender && (hud?.shieldSeconds??0)>0;
  const sb=(icon: IconName,style: React.CSSProperties,onD: ()=>void,cdV: number,label?: string)=>(<button aria-label={label} onPointerDown={e=>{e.stopPropagation();onD();}} onClick={e=>{if(e.detail===0)onD();}} style={{position:'absolute',borderRadius:'50%',color:'#fff',fontWeight:900,touchAction:'none',zIndex:3,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',...style}}><GameIcon name={icon} size={Number(style.fontSize)||22}/>{cdV>0.05&&<div style={{position:'absolute',inset:0,background:'#000a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,fontWeight:900}}>{cdV.toFixed(1)}</div>}</button>);
  return(<>
    <div onPointerDown={lS} onPointerMove={lM} onPointerUp={lE} onPointerCancel={lE} onLostPointerCapture={lE} style={{position:'absolute',inset:0,touchAction:'none',zIndex:1}}/>
    <div className="game-joystick" ref={baseRef} onPointerDown={jS} onPointerMove={jM} onPointerUp={jE} onPointerCancel={jE} onLostPointerCapture={jE} style={{position:'absolute',left:18,bottom:22,borderRadius:'50%',background:'radial-gradient(circle,#ffffff28,#00000060)',border:'2px solid #ffffff50',touchAction:'none',zIndex:3}}>
      <div style={{position:'absolute',left:'50%',top:'50%',width:50,height:50,marginLeft:-25,marginTop:-25,borderRadius:'50%',background:'radial-gradient(circle,#ffcc33,#aa7700)',border:'2px solid #fff8',transform:`translate(${knob.x}px,${knob.y}px)`,boxShadow:'0 2px 8px #000a'}}/>
    </div>
    <button className="game-run-button" aria-label="Correr" aria-pressed={sprint} onClick={()=>{
      const next=!sprint;
      setSprint(next);inputRef.current.sprint=next;
    }}><GameIcon name="wind" size={27}/></button>
    {fighting&&sb('fist',{right:16,bottom:16,width:92,height:92,fontSize:28,background:'radial-gradient(circle,#ff555588,#7a0000)',border:'3px solid #ff8888'} as React.CSSProperties,()=>inputRef.current.punches++,0,'Soco')}
    {fighting&&isDefender&&<button type="button" className="game-shield-button"
      aria-label={kit.first.name} aria-pressed={shieldActive} data-recharging={!shieldActive&&(cds.s1??0)>0}
      onPointerDown={event=>{event.stopPropagation();inputRef.current.skill1=true;}}
      onClick={event=>{if(event.detail===0)inputRef.current.skill1=true;}}>
      <GameIcon name="shield" size={31}/>
      {(shieldActive||(cds.s1??0)>0)&&<span aria-hidden="true"
        style={{transform:`scaleX(${shieldActive ? hud.shieldSeconds/hardheadShield.duration : 1-cds.s1/hardheadShield.cooldown})`}}/>}
    </button>}
    {fighting&&!isDefender&&sb(kit.first.icon,{right:120,bottom:99,width:72,height:72,fontSize:24,background:hud?.ready?.s1&&(cds.s1||0)<=0.05?'radial-gradient(circle,#ffaa3366,#7a4400)':'#1a1a22',border:'2px solid #ffaa55',opacity:hud?.ready?.s1?1:0.5} as React.CSSProperties,()=>inputRef.current.skill1=true,cds.s1||0,kit.first.name)}
    {fighting&&sb(kit.second.icon,{right:25,bottom:118,width:72,height:72,fontSize:24,background:hud?.ready?.s2&&(cds.s2||0)<=0.05?'radial-gradient(circle,#bb55ff66,#3a0a55)':'#1a1a22',border:'2px solid #cc88ff',opacity:hud?.ready?.s2?1:0.5} as React.CSSProperties,()=>inputRef.current.skill2=true,cds.s2||0,kit.second.name)}
    <button type="button" className="game-jump-button" style={{right:fighting?120:18}}
      aria-label={'Pular · toque de novo no ar para '+kit.air.name}
      data-boost-ready={!!airReady} data-boost-used={!!hud?.plaza?.airSpent}
      onPointerDown={event=>{event.stopPropagation();inputRef.current.jump++;}}
      onClick={event=>{if(event.detail===0)inputRef.current.jump++;}}>
      <GameIcon name={airIcon} size={30}/>
    </button>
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

function PlayerCounters({level,coins}: Pick<Profile,'level'|'coins'>) {
  return <div className="game-player-counters">
    <span className="counter-level" aria-label={`Nível ${level}`}>
      <GameIcon name="star" size={18}/><strong>{level}</strong>
    </span>
    <span className="counter-coins" aria-label={`${coinFormat.format(coins)} moedas`}>
      <GameIcon name="coins" size={20}/><strong>{coinFormat.format(coins)}</strong>
    </span>
  </div>;
}

const rarityNames: Record<string,string> = {
  comum:'Comum', magico:'Mágico', raro:'Raro', excelente:'Excelente', lendario:'Lendário',
};

function InventoryPanel({profile,onAction,onClose}:{
  profile:Pick<Profile,'inventory'|'equipped'|'level'|'coins'>;
  onAction?:(action:InventoryAction)=>void;
  onClose:()=>void;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{dialog.current?.showModal();},[]);
  const {equipped,inventory}=profile;
  function close() {
    dialog.current?.close();
    onClose();
  }
  return <dialog ref={dialog} className="game-inventory" aria-label="Inventário"
    onCancel={event=>{event.preventDefault();close();}}
    onKeyDown={event=>event.stopPropagation()} onKeyUp={event=>event.stopPropagation()}>
    <header>
      <h2><GameIcon name="backpack" size={26}/> Inventário</h2>
      <PlayerCounters level={profile.level} coins={profile.coins}/>
      <button type="button" className="inventory-icon" aria-label="Fechar inventário" autoFocus onClick={close}>
        <GameIcon name="close" size={26}/>
      </button>
    </header>
    <div className="inventory-content">
      <h3>Equipado</h3>
      <div className="inventory-equipped">
        {(['arma','armadura'] as const).map(slot=>{
          const item=equipped[slot];
          const label=slot==='arma'?'Arma':'Armadura';
          return <article className="inventory-card" key={slot} aria-label={label} style={{borderColor:item?.rarityHex}}>
            <div className="inventory-card-heading">
              <GameIcon name={slot==='arma'?'swords':'shield'} size={26}/>
              <strong style={{color:item?.rarityHex}}>{item?.name??label}{item&&item.plus>0?` +${item.plus}`:''}</strong>
            </div>
            {item?<ItemPower item={item}/>:<small>Vazio</small>}
          </article>;
        })}
      </div>
      <h3>Mochila <span aria-label={`${inventory.length} de ${BAG_CAPACITY} espaços`}>{inventory.length}/{BAG_CAPACITY}</span></h3>
      {inventory.length===0&&<p className="inventory-empty">Enfrente um robô inimigo para encontrar itens.</p>}
      <div className="inventory-items">
        {inventory.map(item=><article key={item.uid} className="inventory-card" style={{borderColor:item.rarityHex}}>
          <div className="inventory-card-heading">
            <GameIcon name={item.slot==='arma'?'swords':'shield'} size={28}/>
            <strong style={{color:item.rarityHex}}>{item.name}{item.plus>0?` +${item.plus}`:''}</strong>
          </div>
          <small>{rarityNames[item.rarity]} · Nível {item.lvl}</small>
          <div className="inventory-card-footer">
            <ItemPower item={item}/>
            {onAction&&<div className="inventory-actions">
              <button type="button" className="inventory-icon inventory-equip" aria-label={`Equipar ${item.name}`}
                onClick={()=>onAction({type:'equip',uid:item.uid})}><GameIcon name="check" size={25}/></button>
              <button type="button" className="inventory-icon inventory-sell" aria-label={`Vender ${item.name}`}
                onClick={()=>onAction({type:'sell',uid:item.uid})}><GameIcon name="coins" size={25}/></button>
            </div>}
          </div>
        </article>)}
      </div>
    </div>
  </dialog>;
}

function Picker({ onPick, onBack }: { onPick: (id: ClassId) => void; onBack: () => void }) {
  const [selected, setSelected] = useState<ClassId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <main className="robot-picker game-themed-screen">
      <header>
        <button type="button" className="game-toolbar-button robot-picker-back" aria-label="Voltar ao menu" onClick={onBack}>
          <GameIcon name="back" size={28} />
        </button>
      </header>
      <div className="robot-picker-grid" role="group" aria-label="Escolha seu robô">
        {MENU_CHAR_ORDER.map(id => {
          const robot = CHARACTER_DATA[id];
          return (
            <button type="button" key={id} className="robot-picker-card" aria-label={robot.name}
              aria-haspopup="dialog" style={{ borderColor: robot.accentColor }} onClick={() => setSelected(id)}>
              <img src={robotPortraitUrl(id)} alt="" width={360} height={360} draggable={false} />
            </button>
          );
        })}
      </div>
      <dialog ref={dialog} className="robot-picker-dialog" aria-label={selected ? CHARACTER_DATA[selected].name : undefined}
        onClose={() => setSelected(null)}>
        {selected && <>
          <img className="robot-picker-preview" src={robotPortraitUrl(selected)} alt=""
            width={360} height={360} draggable={false} />
          <div className="robot-picker-actions">
            <button type="button" className="game-toolbar-button" aria-label="Voltar" onClick={() => dialog.current?.close()}>
              <GameIcon name="back" size={34} />
            </button>
            <button type="button" className="game-toolbar-button robot-picker-start" aria-label="Iniciar jornada"
              autoFocus onClick={() => onPick(selected)}>
              <GameIcon name="play" size={34} />
            </button>
          </div>
        </>}
      </dialog>
    </main>
  );
}

const lumiLines = {
  arrival: 'Oi! Pode buscar a célula lá no alto, por favor? Pule e toque de novo no ar.',
  return: 'Obrigada pela célula! Vamos acender o farol?',
};
const canNarrate = () => typeof window.SpeechSynthesisUtterance === 'function' && !!window.speechSynthesis;
function speakGuide(line: string) {
  if (!canNarrate()) return;
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  const speech = new SpeechSynthesisUtterance(line);
  speech.lang = 'pt-BR';
  speech.rate = 0.9;
  window.speechSynthesis.speak(speech);
}

function GuideDialogue({name,line,icon,action,onContinue,onHint,onMission}: {
  name:string; line:string; icon:IconName; action:string; onContinue:()=>void; onHint?:()=>void; onMission?:()=>void;
}) {
  return <section className="plaza-dialogue guide-dialogue" role="dialog" aria-label={`Conversa com ${name}`}>
    <span className="guide-dialogue-icon"><GameIcon name={icon} size={30}/></span>
    <div className="guide-dialogue-copy"><strong>{name}</strong><p>{line}</p></div>
    <div className="guide-dialogue-actions">
      {onMission&&<button type="button" className="game-toolbar-button guide-cache-hint" aria-label="Aceitar missão extra" onClick={onMission}>
        <GameIcon name="star" size={26}/>
      </button>}
      {onHint&&<button type="button" className="game-toolbar-button guide-cache-hint" aria-label="Pista do baú" onClick={onHint}>
        <GameIcon name="chest" size={26}/>
      </button>}
      {canNarrate()&&<button type="button" className="game-toolbar-button guide-listen"
        aria-label={`Ouvir ${name} de novo`} onClick={()=>speakGuide(line)}><GameIcon name="volume" size={26}/></button>}
      <button type="button" className="game-toolbar-button guide-continue" aria-label={action} onClick={()=>{
        if(canNarrate())window.speechSynthesis.cancel();
        onContinue();
      }}><GameIcon name="play" size={24}/><span>{action}</span></button>
    </div>
  </section>;
}

function SessionDialog({mode,quality,effectsEnabled,onQuality,onSound,onResume,onExit}:{
  mode:'pause'|'settings'; quality:Quality; effectsEnabled:boolean;
  onQuality:(quality:Quality)=>void; onSound:()=>void; onResume:()=>void; onExit:()=>void;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const paused=mode==='pause';
  useEffect(()=>{dialog.current?.showModal();},[]);
  function resume() {
    dialog.current?.close();
    onResume();
  }
  return <dialog ref={dialog} className="game-session-dialog" aria-label={paused?'Jogo pausado':'Configurações'}
    onCancel={event=>{event.preventDefault();resume();}}
    onKeyDown={event=>event.stopPropagation()} onKeyUp={event=>event.stopPropagation()}>
    <h2><GameIcon name={paused?'pause':'settings'} size={24}/> {paused?'Jogo pausado':'Configurações'}</h2>
    {!paused&&<>
      <button type="button" className="session-sound" aria-label="Efeitos sonoros" aria-pressed={effectsEnabled} onClick={onSound}>
        <GameIcon name={effectsEnabled?'volume':'muted'} size={22}/> Som
      </button>
      <fieldset className="session-quality">
        <legend>Qualidade gráfica</legend>
        {qualities.map(value=><button type="button" key={value} aria-pressed={quality===value}
          onClick={()=>onQuality(value)}>{qualityNames[value]}</button>)}
      </fieldset>
      <button type="button" className="session-exit" onClick={onExit}><GameIcon name="exit" size={22}/> Sair da partida</button>
    </>}
    <button type="button" className="session-resume" aria-label="Voltar ao jogo" autoFocus onClick={resume}>
      <GameIcon name="play" size={paused?37:25}/> Voltar ao jogo
    </button>
  </dialog>;
}

function Game3D({clsId,onBack,profile,onProgress,onQuality,onCoopReward}: {onCoopReward:(room:Room)=>Partial<SavedRun>|null;onQuality:(q:Quality)=>void,profile: Profile, clsId: ClassId, onBack: ()=>void, onProgress: (run: SavedRun)=>void}){
  const progress = useRef<SavedRun>({
    inventory: profile.inventory, equipped: profile.equipped, level: profile.level,
    xp: profile.xp, coins: profile.coins, bossProgress: profile.bossProgress,
    missions:profile.missions, world:profile.world, currentZone:profile.currentZone,
  });
  const inputRef=useRef({sprint:false,panel:null as SessionPanel,readingTower:false,towerAction:null as "guide"|"chest"|null,mapOpen:false,travel:false,pinRequest:null as number|null,cancelGlide:false,mx:0,my:0,lookDX:0,lookDY:0,looking:false,dismissedCelebration:profile.world.stage==="lit",jump:0,interact:false,continueDialogue:false,openVolcanicCache:false,startSideQuest:null as SideQuestId|null,punches:0,skill1:false,skill2:false,inventoryActions:[] as InventoryAction[],rematch:false,summonBoss:false,keys:{} as Record<string,boolean>});
  const friends=useCoop();
  const room=friends.room;
  const playingTogether=!!room && (room.stage==='playing'||room.stage==='won') && !!room.me.robot;
  const displayRobot=playingTogether?room.me.robot!:clsId;
  const coopProgress=useRef<SavedRun>(progress.current);
  if(playingTogether){
    coopProgress.current={...progress.current,world:{...progress.current.world,stage:'lit',scene:'plaza',
      plaza:room.me.pos,pin:room.region,portRings:0,lairBeacons:room.lit}};
  }
  const hudRef=useRef<any>(null),sizeRef=useRef({w:360,h:640}),overlayRef=useRef<HTMLCanvasElement>(null);
  const[hud,setHud]=useState<any>(null);
  const[panel,setPanel]=useState<SessionPanel>(null);
  const quality = profile.quality;
  const qualityRef = useRef<Quality>(quality);
  qualityRef.current = quality;
  const[effectsEnabled,setEffectsEnabled]=useState(soundEffectsEnabled);
  const plazaMode=true;
  const [celebrationDismissed, setCelebrationDismissed] = useState(profile.world.stage==="lit");
  const [mapOpen,setMapOpen]=useState(false);
  const [groupDestination,setGroupDestination]=useState<number|null>(null);
  const [towerDialog,setTowerDialog]=useState(false);
  const [guideLine,setGuideLine]=useState<{name:string;line:string;icon:IconName;hasCacheHint?:boolean;sideQuest?:SideQuestId}|null>(null);
  const plazaHud = plazaMode ? hud?.plaza as { stage: PlazaStage; x:number;z:number;regionalGuide:number;resident:number;rematch:number;nearPortal:number;nearGuide:boolean;nearChest:boolean;nearVolcanicCache:boolean;nearFriends:boolean;airborne:boolean;airSpent:boolean;guide:JourneyGuide|null;guideHeading:ReturnType<typeof getGuideHeading>|null; talking: boolean; canTalk: boolean } | undefined : undefined;
  function changePanel(open:SessionPanel) {
    const input=inputRef.current;
    Object.assign(input,{panel:open,keys:{},mx:0,my:0,lookDX:0,lookDY:0,
      looking:false,jump:0,punches:0,skill1:false,skill2:false});
    setPanel(open);
    if (canNarrate()) {
      const voice=window.speechSynthesis;
      if (open && voice.speaking) voice.pause();
      if (!open && voice.paused) voice.resume();
    }
  }
  useEffect(()=>{
    const dn=(event: KeyboardEvent)=>{
      const key=event.key.toLowerCase();
      if (inputRef.current.panel || inputRef.current.mapOpen) return;
      inputRef.current.keys[key]=true;
      if (key===' ') {
        if (!event.repeat) inputRef.current.jump++;
        event.preventDefault();
      }
      if (key==='j'&&!event.repeat) inputRef.current.punches++;
      if (!event.repeat && ['w','a','s','d',' ','j','k','l'].includes(key)) unlockGameAudio();
      if (key==='i'&&!event.repeat) changePanel('inventory');
      if (key==='p'&&!event.repeat) changePanel('pause');
    };
    const up=(e: KeyboardEvent)=>{inputRef.current.keys[e.key.toLowerCase()]=false;};
    window.addEventListener('keydown',dn);window.addEventListener('keyup',up);
    const iv=setInterval(()=>{if(hudRef.current)setHud(hudRef.current);},140);
    return()=>{window.removeEventListener('keydown',dn);window.removeEventListener('keyup',up);clearInterval(iv);};
  },[clsId]);
  const dialogue = plazaHud?.stage === 'return' ? lumiLines.return : lumiLines.arrival;
  useEffect(() => () => { if (canNarrate()) window.speechSynthesis.cancel(); }, []);
  useEffect(()=>{
    if(playingTogether&&room?.wins?.length){
      const patch=onCoopReward(room);
      if(patch)progress.current={...progress.current,...patch};
    }
  },[playingTogether,room?.wins?.length,room?.id,onCoopReward]);
  useEffect(()=>{
    if(playingTogether){inputRef.current.panel=null;setPanel(null);setMapOpen(false);}
    else if(friends.active){inputRef.current.panel='friends';setPanel('friends');}
  },[playingTogether,friends.active]);
  useEffect(()=>{
    if(!playingTogether)return;
    inputRef.current.mapOpen=false;
    setMapOpen(false);
    setGroupDestination(null);
  },[playingTogether,room?.region]);
  const celebrating = !playingTogether&&plazaHud?.stage === 'lit' && !celebrationDismissed;
  const exploring = (playingTogether||plazaHud?.stage==='lit') && !!plazaHud && !celebrating;
  const {portals,pin,tower}=profile.world;
  const towerLine=tower.stage==='offer'?quest.offer:tower.stage==='turnIn'||tower.stage==='chest'?quest.turnIn:tower.stage==='done'?quest.done:quest.collect;
  function meetGuide(id:string) {
    const current=progress.current;
    if (current.world.guidesMet.includes(id)) return;
    const next={...current,world:{...current.world,guidesMet:[...current.world.guidesMet,id]}};
    progress.current=next;
    onProgress(next);
  }
  function openTowerDialog() {
    Object.assign(inputRef.current,{readingTower:true,mx:0,my:0,lookDX:0,lookDY:0,jump:0,keys:{}});
    meetGuide('tico');
    setTowerDialog(true);
    speakGuide(towerLine);
  }
  const from=plazaHud?.nearPortal ?? -1;
  const dest=from===4 || (pin!==from && portals.includes(pin)) ? pin : 4;
  const canTravel=!playingTogether && exploring && from>=0 && dest!==from && portals.includes(dest);
  const rematchId=playingTogether?-1:plazaHud?.rematch??-1;
  const canOpenTowerChest=plazaHud?.nearChest&&tower.stage==='chest';
  const resident=trailGuides[plazaHud?.resident??-1];
  const showResident=!playingTogether&&resident&&!canTravel&&rematchId<0&&!plazaHud?.nearGuide&&!canOpenTowerChest&&
    (plazaHud?.regionalGuide??-1)<0&&!plazaHud?.canTalk&&!plazaHud?.talking&&!hud?.bossActive;
  const currentRegion=exploring?regionAt(plazaHud.x,plazaHud.z):null;
  const regionalBoss=lairs.findIndex(lair=>lair.region===currentRegion);
  const guide=plazaHud?.guide;
  const guideHeading=plazaHud?.guideHeading;
  const showHeading=guide&&guide.direction!==false&&guideHeading&&!plazaHud?.talking&&!towerDialog&&!mapOpen&&!panel&&!guideLine;
  const activeLair=lairs[hud?.activeBossId];
  let explorationGoal=activeLair?`Enfrente o ${activeLair.boss}`:guide?.label??'Explore o mapa';
  if(!activeLair&&!guide&&regionalBoss>=0&&!profile.bossProgress.regional.includes(regionalBoss)&&
     (regionalBoss!==3||tower.stage==='done')&&(regionalBoss!==1||profile.world.portRings===port.rings.length)){
    explorationGoal=lairs[regionalBoss].hint;
  }
  const missionIcon = plazaHud?.stage==='cell' ? 'up' : plazaHud?.stage==='lit' ? 'check' : 'speech';
  const c=CLASSES[displayRobot];
  const portalSwap=playingTogether && !!plazaHud && portalAt(plazaHud.x,plazaHud.z)>=0;
  return(<div className="game-play-screen" onPointerDownCapture={unlockGameAudio} style={{position:'fixed',inset:0,overflow:'hidden',background:'#7bceef'}}>
    <Scene3D key={playingTogether?room.id+displayRobot:clsId} clsId={displayRobot} coop={playingTogether?friends.frame:undefined} inputRef={inputRef} hudRef={hudRef} overlayRef={overlayRef} sizeRef={sizeRef} qualityRef={qualityRef} plazaMode={plazaMode} progress={playingTogether?coopProgress:progress} onProgress={onProgress}/>
    <canvas ref={overlayRef} style={{position:'absolute',inset:0,zIndex:2,pointerEvents:'none'}}/>
    {hud?.debugReport&&<output className="game-debug">{hud.debugReport}</output>}
    <div className="game-hud-dock">
    <div className="game-hud-guide" data-map={exploring&&!towerDialog&&!guideLine?true:undefined}>
    {plazaMode ? <div className="plaza-goal">
      <strong>{exploring?regionNames[regionAt(plazaHud.x,plazaHud.z)]:'Praça do Farol'}</strong>
      <div className="mission-guidance">
        {showHeading&&<span className="mission-direction" aria-hidden="true" data-near={guideHeading.near}>
          {guideHeading.near?<GameIcon name={guide.icon} size={23}/>:
            <span style={{transform:`rotate(${guideHeading.angle}rad)`}}><GameIcon name="up" size={24}/></span>}
        </span>}
        <span><GameIcon name={guide?.icon??missionIcon}/> {exploring?explorationGoal:PLAZA_GOALS[plazaHud?.stage ?? 'arrival']}</span>
      </div>
      {guide?.steps&&<div className="mission-progress" role="img" aria-label={`${guide.steps.current} de ${guide.steps.total}`}>
        {Array.from({length:guide.steps.total},(_,i)=><span key={i} className={i<guide.steps!.current?'done':undefined}>
          <GameIcon name={i<guide.steps!.current?'check':guide.steps!.icon??guide.icon} size={19}/>
        </span>)}
      </div>}
    </div> : <HUD hud={hud} clsId={clsId}/>}
    {exploring&&!towerDialog&&!guideLine&&<AdventureMap x={plazaHud.x} z={plazaHud.z}
      visited={playingTogether?regionNames.map((_,id)=>String(id)):profile.world.explored}
      pin={playingTogether?groupDestination??room.region:pin} open={mapOpen}
      onGroupTravel={playingTogether&&room.me.role==='host'&&!friends.busy?()=>{
        void friends.send('travel',{region:groupDestination??room.region});
        inputRef.current.mapOpen=false;
        setMapOpen(false);
      }:undefined}
      onAlbum={()=>{inputRef.current.mapOpen=false;setMapOpen(false);changePanel('album');}}
      onPin={id=>{if(playingTogether)setGroupDestination(id);else inputRef.current.pinRequest=id;}} onOpen={value=>{Object.assign(inputRef.current,{mapOpen:value,keys:{},mx:0,my:0,lookDX:0,lookDY:0,jump:0});setMapOpen(value);}}/>}
    </div>
    <div className="game-hud-utility">
    {hud?.bossActive&&<meter className="game-sr-only" aria-label="Vida do chefão" min={0} max={hud.bossMaxHp} value={Math.max(0,hud.bossHp)}/>}
    {(hud?.bossActive||hud?.enemyNearby)&&<div className="regional-health"><GameIcon name="shield" size={18}/>
      <meter aria-label="Vida do robô" min={0} max={hud.maxHp} value={Math.max(0,hud.hp)}/></div>}
      {playingTogether && <button type="button" className="game-toolbar-button game-backpack-trigger" aria-label="Abrir sala" onClick={()=>changePanel('friends')}>
        <GameIcon name="computer" size={28}/>
      </button>}
      {!playingTogether&&<button type="button" className="game-toolbar-button game-backpack-trigger" onClick={()=>changePanel('inventory')}
        aria-haspopup="dialog" aria-label="Inventário"><GameIcon name="backpack" size={32}/></button>}
    </div>
    </div>
    {coopApi&&!playingTogether&&plazaHud?.nearFriends&&!panel&&!mapOpen&&!towerDialog&&!guideLine&&!plazaHud.talking&&!celebrating&&
      <button type="button" className="plaza-talk region-interact" aria-label="Abrir Terminal de Amigos" onClick={()=>changePanel('friends')}>
        <GameIcon name="computer" size={27}/> Terminal de Amigos
      </button>}
    {portalSwap&&!panel&&<button type="button" className="plaza-talk region-interact" aria-label="Trocar de robô" onClick={()=>changePanel('friends')}>
      <GameIcon name="robot" size={26}/> Trocar robô
    </button>}
    {playingTogether&&<div className="coop-status" role="status">{friends.error||(room.peers.some(peer=>!peer.online)?'Esperando alguém voltar…':
      room.stage==='won'?'Vitória do grupo!':room.patrolDefeats?
        'Patrulhas derrotadas: '+room.patrolDefeats:'Grupo conectado')}</div>}
    {rematchId>=0&&!mapOpen&&!panel&&!towerDialog&&!guideLine&&!hud?.bossActive&&
      <button type="button" className="plaza-talk rematch-button" onClick={()=>{inputRef.current.rematch=true;}}>
        <GameIcon name="swords" size={23}/> Revanche
      </button>}
    {showResident&&!mapOpen&&!panel&&!guideLine&&!towerDialog&&!celebrating&&
      <button type="button" className="plaza-talk" onClick={()=>{
        Object.assign(inputRef.current,{readingTower:true,keys:{},mx:0,my:0,jump:0});
        const task=sideQuests.find(quest=>quest.guide===resident);
        const step=task?profile.world.sideQuests[task.id]:0;
        const line=task&&(step===3?task.complete:task.request)||resident.line;
        meetGuide(resident.id);
        setGuideLine({name:resident.name,line,icon:task?.icon??resident.icon,sideQuest:step===0?task?.id:undefined});
        speakGuide(line);
      }}><GameIcon name="speech" size={22}/> Falar com {resident.name}</button>}
    {rematchId<0&&canTravel&&!towerDialog&&!mapOpen&&!panel&&!guideLine&&!plazaHud.nearGuide&&!canOpenTowerChest&&plazaHud.regionalGuide<0&&<button className="plaza-talk" onClick={()=>{inputRef.current.travel=true;speakGuide('Vamos para '+regionNames[dest]);}}><GameIcon name="orbit"/> {regionNames[dest]}</button>}
    {!mapOpen&&!panel&&!guideLine&&!towerDialog&&!plazaHud?.talking&&!celebrating&&<Controls inputRef={inputRef} hud={hud} clsId={displayRobot} plazaMode={plazaMode} exploring={exploring}/>}
    {exploring&&!mapOpen&&!panel&&!towerDialog&&!guideLine&&plazaHud.nearGuide&&!canOpenTowerChest&&
      <button className="plaza-talk" onClick={openTowerDialog}><GameIcon name="speech" size={22}/> Falar com Tico</button>}
    {exploring&&!mapOpen&&!panel&&!towerDialog&&!guideLine&&plazaHud.nearVolcanicCache&&
      <button type="button" className="plaza-talk region-interact" aria-label="Abrir baú escondido" onClick={()=>{
        unlockGameAudio();
        inputRef.current.openVolcanicCache=true;
      }}><GameIcon name="chest" size={28}/> Abrir baú</button>}
    {exploring&&!mapOpen&&!panel&&!towerDialog&&!guideLine&&canOpenTowerChest&&
      <button className="plaza-talk" onClick={()=>{inputRef.current.towerAction='chest';}}><GameIcon name="backpack" size={22}/> Abrir baú</button>}
    {exploring&&!mapOpen&&!panel&&!towerDialog&&!guideLine&&!plazaHud.nearGuide&&!canOpenTowerChest&&!hud?.bossActive&&plazaHud.regionalGuide>=0&&
      <button className="plaza-talk region-interact" onClick={()=>{
        const id=plazaHud.regionalGuide;
        const guide=regionalGuides[id];
        const mission=lairMissions.find(task=>task.boss===id);
        let line=mission&&!missionCleared(mission,profile.world.lairBeacons)?mission.line:guide.line;
        let icon:IconName=mission?.icon??lairs[id].icon;
        if (profile.bossProgress.regional.includes(id)) {
          line='Obrigado por ajudar! O caminho ficou seguro.';
          icon='check';
        } else if (id===PORT_BOSS) {
          if (profile.world.portRings<port.rings.length) {
            line=port.instructions;
            icon='rocket';
          } else {
            line='Obrigado por acender a pista! Siga a luz azul até o Rei dos Raios.';
          }
        } else if (id===3 && tower.stage!=='done') {
          line='Oi! Pode ajudar o Tico a consertar o relógio, por favor? Siga a luz até ele.';
          icon='settings';
        } else if (id===FORTRESS_BOSS && countRegionalBadges(profile.bossProgress.regional)===4) {
          line='Obrigado pelas quatro insígnias! A entrada da Fortaleza está aberta.';
        } else if (id===FORTRESS_BOSS) {
          line='Oi! Pode trazer as quatro insígnias, por favor? Elas abrem a Fortaleza.';
        }
        Object.assign(inputRef.current,{readingTower:true,keys:{},mx:0,my:0,jump:0});
        const hasCacheHint=id===0 && !profile.world.lavaChestOpened &&
          volcanicCacheUnlocked(profile.world.lairBeacons,profile.bossProgress.regional);
        meetGuide('region-'+lairs[id].region);
        setGuideLine({name:guide.name,line,icon,hasCacheHint});speakGuide(line);
      }}><GameIcon name="speech" size={22}/> Conversar</button>}
    {guideLine&&<GuideDialogue {...guideLine} action="Continuar" onContinue={()=>{
      inputRef.current.readingTower=false;
      setGuideLine(null);
    }} onMission={guideLine.sideQuest?()=>{
      inputRef.current.startSideQuest=guideLine.sideQuest??null;
      inputRef.current.readingTower=false;
      setGuideLine(null);
      if(canNarrate()) window.speechSynthesis.cancel();
    }:undefined} onHint={guideLine.hasCacheHint?()=>{
      const line='Vi um baú do outro lado da ponte. Procure o brilho dourado entre as pedras escuras!';
      setGuideLine({name:guideLine.name,line,icon:'chest'});
      speakGuide(line);
    }:undefined}/>}
    {towerDialog&&<GuideDialogue name={quest.npc} line={towerLine}
      icon={tower.stage==='turnIn'||tower.stage==='chest'?'backpack':tower.stage==='done'?'check':'settings'}
      action={tower.stage==='offer'?'Vamos lá':tower.stage==='turnIn'?'Entregar engrenagens':'Continuar'} onContinue={()=>{
        inputRef.current.readingTower=false;
        inputRef.current.towerAction='guide';
        setTowerDialog(false);
      }}/>}
    {plazaHud?.canTalk&&!plazaHud.talking&&!panel&&!guideLine&&(plazaHud.stage==='arrival'||plazaHud.stage==='return')&&
      <button className="plaza-talk" onClick={()=>{inputRef.current.mx=0;inputRef.current.my=0;inputRef.current.interact=true;meetGuide('lumi');speakGuide(dialogue);}}><GameIcon name="speech" size={22}/> Conversar</button>}
    {plazaHud?.talking&&<GuideDialogue name="Lumi" line={dialogue}
      icon={plazaHud.stage==='arrival'?(clsId==='ostronauti'?'rocket':'up'):'bolt'}
      action={plazaHud.stage==='arrival'?'Vamos lá':'Acender farol'}
      onContinue={()=>{inputRef.current.continueDialogue=true;}}/>}
    {celebrating&&<section className="plaza-dialogue plaza-finish" aria-label="Missão concluída" role="status">
      <strong><GameIcon name="check"/> Missão concluída</strong>
      <p>As luzes mostram o caminho até a Torre do Tempo. Encontre o portal para voltar!</p>
      <div>
        <button className="game-toolbar-button" onClick={()=>{
          inputRef.current.dismissedCelebration=true;
          setCelebrationDismissed(true);
          speakGuide(clsId==='ostronauti'
            ? 'Siga as luzes até a Torre do Tempo! Na rampa, toque no foguete duas vezes para planar.'
            : 'Siga as luzes até a Torre do Tempo! Toque no pulo de novo no ar para usar o seu impulso.');
        }}><GameIcon name="clock"/> Encontrar a torre</button>
      </div>
    </section>}
    {panel==='inventory'&&<InventoryPanel profile={profile}
      onAction={action=>inputRef.current.inventoryActions.push(action)} onClose={()=>changePanel(null)}/>}
    {panel==='friends'&&<FriendsTerminal room={room} busy={friends.busy} error={friends.error} onAction={friends.send} onClose={()=>changePanel(null)}/>}
    {panel==='album'&&<DiscoveryAlbum world={profile.world} onClose={()=>changePanel(null)}/>}
    {(panel==='pause'||panel==='settings')&&<SessionDialog mode={panel} quality={quality} effectsEnabled={effectsEnabled}
      onQuality={onQuality} onResume={()=>changePanel(null)} onExit={onBack} onSound={()=>{
        const enabled=toggleSoundEffects();
        setEffectsEnabled(enabled);
        if (enabled) {unlockGameAudio();playGameSound('collect',.65);}
      }}/>}
    <div className="game-session-bar">
      <PlayerCounters level={profile.level} coins={profile.coins}/>
      <span className="game-session-name" style={{color:c.glow}}>{c.name}</span>
      <div className="game-session-spacer"/>
      <button type="button" className="game-toolbar-button" onClick={()=>changePanel('pause')} aria-haspopup="dialog" aria-label="Pausar">
        <GameIcon name="pause" size={24}/>
      </button>
      <button type="button" className="game-toolbar-button" onClick={()=>changePanel('settings')} aria-haspopup="dialog" aria-label="Configurações">
        <GameIcon name="settings" size={24}/>
      </button>
    </div>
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
    {showBackpack&&<InventoryPanel profile={profile} onClose={()=>setShowBackpack(false)}/>}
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
  const claimCoopReward=useCallback((room:Room)=>{
    const current=profileRef.current;
    if(!current)return null;
    const earned=room.wins.filter(win=>!current.coopRewards.includes(win.id));
    if(!earned.length)return null;
    const ids=earned.map(win=>win.boss);
    const patch={coins:current.coins+earned.length*120,
      bossProgress:{defeatedIdx:Math.max(current.bossProgress.defeatedIdx,...ids),regional:[...new Set([...current.bossProgress.regional,...ids])]},
      world:{...current.world,lairBeacons:[...new Set([...current.world.lairBeacons,...room.lit])]}};
    record({...patch,coopRewards:[...current.coopRewards,...earned.map(win=>win.id)]});
    return patch;
  },[record]);
  if(saveError) return <main className="progress-backdrop"><section className="progress-settings" role="alert"><h2>Progresso</h2><p>{saveError}</p>
    {profile&&<details><summary>Resgatar a partida desta sessão</summary><ProgressSettings profile={profile} onSave={savePatch} close={()=>location.reload()}/></details>}
    <button onClick={()=>location.reload()}>Reabrir o jogo</button></section></main>;
  if(status==='loading')return <BootScreen/>;
  if(!profile)return <BootScreen/>;
  if(screen==='bosses')return <BossScreen onBack={()=>setScreen('menu')} regional={profile.bossProgress.regional}/>;
  if(screen==='citymap')return <CityMapScreen onBack={()=>setScreen('menu')}/>;
  if(screen==='powers')return <PowersScreen onBack={()=>setScreen('menu')}/>;
  const startJourney = (id: ClassId) => {
    unlockGameAudio();
    record({selectedRobot:id});
    setClsId(id);
    setScreen('game');
  };
  if(screen==='menu')return <MainMenu profile={profile} onBattle={()=>startJourney(profile.selectedRobot)} onCharacters={()=>setScreen('picker')} onSave={savePatch} onBosses={()=>setScreen('bosses')} onCityMap={()=>setScreen('citymap')} onPowers={()=>setScreen('powers')}/>;
  if(screen==='picker')return <Picker onPick={startJourney} onBack={()=>setScreen('menu')}/>;
  return <Game3D profile={profile} clsId={clsId!} onProgress={record} onCoopReward={claimCoopReward} onQuality={q=>record({quality:q})} onBack={()=>setScreen('menu')}/>;
}
