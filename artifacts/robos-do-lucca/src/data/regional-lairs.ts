import type { IconName } from '../components/GameIcon';
import {lairMissions,missionCleared,type BeaconId} from './lair-missions';

type Lair = { x:number; z:number; tint:number; name:string; hint:string; boss:string; icon:IconName; region:number };
export const lairs = [
  {x:338,z:-26,tint:0xff7845,name:'Distrito Vulcânico',region:5,boss:'Dragão Mecânico',icon:'flame',
    hint:'Atravesse a ponte do lago de lava.'},
  {x:265,z:270,tint:0x79e7fd,name:'Porto Espacial',region:8,boss:'Rei dos Raios',icon:'bolt',
    hint:'Siga os cristais azuis para encontrar o Rei dos Raios.'},
  {x:42,z:281,tint:0xff98d5,name:'Vale dos Espinhos',region:7,boss:'Titã de Ferro',icon:'shield',
    hint:'Siga os cristais rosa até o Titã de Ferro.'},
  {x:37,z:-325,tint:0xcc9eff,name:'Torre do Tempo',region:1,boss:'Devorador do Tempo',icon:'clock',
    hint:'Siga os cristais roxos até o Devorador do Tempo.'},
  {x:339,z:-327,tint:0xffe085,name:'Fortaleza',region:2,boss:'Chefe da Fortaleza',icon:'trophy',
    hint:'Quatro insígnias abrem o caminho da Fortaleza.'},
] satisfies readonly Lair[];

export const PORT_BOSS = 1;
export const FORTRESS_BOSS = 4;
const regionalIds = [0,1,2,3];

export type BossProgress = {
  defeated:readonly number[];
  runwayLit:boolean;
  towerRepaired:boolean;
  lit:readonly BeaconId[];
};

export const countRegionalBadges = (defeated:readonly number[]) =>
  regionalIds.filter(id=>defeated.includes(id)).length;

export function bossAvailable(id:number,progress:BossProgress) {
  if (progress.defeated.includes(id)) return false;
  if (id===PORT_BOSS) return progress.runwayLit;
  if (id===3) return progress.towerRepaired;
  if (id===FORTRESS_BOSS) return countRegionalBadges(progress.defeated)===regionalIds.length;
  const mission=lairMissions.find(task=>task.boss===id);
  return !!mission&&missionCleared(mission,progress.lit);
}

export function nextRegionalBoss(progress:BossProgress,position:{x:number;z:number},pin:number) {
  if (!progress.runwayLit) return -1;
  if (bossAvailable(PORT_BOSS,progress)) return PORT_BOSS;
  if (bossAvailable(FORTRESS_BOSS,progress)) return FORTRESS_BOSS;
  const marked = regionalIds.find(id=>lairs[id].region===pin && !progress.defeated.includes(id));
  if (marked!==undefined) return marked;
  let nearest=-1, distance=Infinity;
  for (const id of regionalIds) {
    if (progress.defeated.includes(id)) continue;
    const lair=lairs[id], next=Math.hypot(position.x-lair.x,position.z-lair.z);
    if (next<distance) {nearest=id;distance=next;}
  }
  return nearest;
}
