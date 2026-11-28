import {lairMissions,missionCleared} from '../data/lair-missions';
import type { IconName } from '../components/GameIcon';
import port from '../data/port-quest.json';
import tower from '../data/tower-quest.json';
import { regionAt, towerRoadX } from './exploration';
import type { Profile } from './profile';
import { lavaCrossingTarget } from './volcanic-lake';
import { countRegionalBadges, FORTRESS_BOSS, lairs, nextRegionalBoss } from '../data/regional-lairs';

type Position = { x:number; z:number };
export type JourneyGuide = {
  target:Position; icon:IconName; label:string; cue:boolean; direction?:boolean;
  steps?:{ current:number; total:number; icon?:IconName };
};
type JourneyProgress = Pick<Profile['world'],'stage'|'tower'|'portRings'|'pin'|'lairBeacons'> & {defeated:readonly number[]};

function nextTowerRoadPoint(position:Position):Position {
  const {x,z}=position;
  // Approach the bridge from the stone plaza before following its curved deck.
  if (z>-10) return {x:5,z:-12};
  const routeX=towerRoadX(z);
  if (Math.abs(x-routeX)>9) return {x:routeX,z};
  const lookAhead=z>-45?8:15;
  const nextZ=Math.max(-300,z-lookAhead);
  return {x:towerRoadX(nextZ),z:nextZ};
}

export function guideJourney(progress:JourneyProgress,position:Position,lumi:Position):JourneyGuide|null {
  const {stage,portRings}=progress;
  const quest=progress.tower;
  if (stage==='arrival') return {target:lumi,icon:'speech',label:'Fale com a Lumi',cue:true};
  if (stage==='cell') return {target:{x:0,z:-5.6},icon:'bolt',label:'Pegue a célula',cue:true};
  if (stage==='return') return {target:lumi,icon:'speech',label:'Volte até a Lumi',cue:true};
  function localTask(boss?:number):JourneyGuide|null {
    const task=lairMissions.find(entry=>(boss===undefined?entry.region===regionAt(position.x,position.z):entry.boss===boss)&&
      !progress.defeated.includes(entry.boss)&&!missionCleared(entry,progress.lairBeacons));
    if (!task) return null;
    const target=task.beacons.find(beacon=>!progress.lairBeacons.includes(beacon.id))!;
    const localLava = task.boss===0 && regionAt(position.x,position.z)===task.region;
    const waypoint = localLava ? lavaCrossingTarget(position,target) : target;
    const crossing = waypoint!==target;
    return {target:waypoint,icon:crossing?'up':task.icon,
      label:crossing?'Siga as luzes da ponte':task.label,cue:true,steps:{ icon:task.icon,
      current:task.beacons.filter(beacon=>progress.lairBeacons.includes(beacon.id)).length,total:task.beacons.length,
    }};
  }
  const regionalTask=localTask();
  if (regionalTask) return regionalTask;
  const dragon=lairs[0];
  if (regionAt(position.x,position.z)===dragon.region && !progress.defeated.includes(0)) {
    return {target:dragon,icon:dragon.icon,label:'Encontre o Dragão Mecânico',cue:true,
      steps:{current:2,total:2,icon:'flame'}};
  }
  if (quest.stage!=='done') {
    if (position.z>-288) return {target:nextTowerRoadPoint(position),icon:'clock',label:'Siga até a Torre do Tempo',cue:false};
    if (quest.stage==='collect') {
      const targets=tower.gears.filter((_,index)=>!quest.gears.includes(index));
      const nearest=targets.reduce<Position|undefined>((best,gear)=>
        !best||Math.hypot(gear.x-position.x,gear.z-position.z)<Math.hypot(best.x-position.x,best.z-position.z)?gear:best,undefined);
      if (nearest) return {target:nearest,icon:'settings',label:'Pegue a engrenagem',cue:true,
        steps:{current:quest.gears.length,total:tower.gears.length}};
    }
    if (quest.stage==='chest') return {target:tower.chest,icon:'backpack',label:'Abra o baú do Tico',cue:true};
    return {target:tower.guide,icon:'speech',label:quest.stage==='turnIn'?'Volte até o Tico':'Fale com o Tico',cue:true};
  }
  const ring=port.rings[portRings];
  if (!ring) {
    if (progress.defeated.includes(FORTRESS_BOSS)) {
      return {target:position,icon:'trophy',label:'Fortaleza conquistada!',cue:false,direction:false};
    }
    const next=nextRegionalBoss({defeated:progress.defeated,runwayLit:true,towerRepaired:true,lit:progress.lairBeacons},position,progress.pin);
    if (next<0) return null;
    const task=localTask(next);
    if (task) return task;
    const lair=lairs[next];
    const label=next===FORTRESS_BOSS?'Entre na Fortaleza':`Encontre o ${lair.boss}`;
    return {target:lair,icon:lair.icon,label,cue:true,
      steps:{current:countRegionalBadges(progress.defeated),total:4,icon:'star'}};
  }
  const inPort=regionAt(position.x,position.z)===port.region;
  return {target:ring,icon:'rocket',label:inPort?'Pule pelo anel dourado':'Explore até o Porto Espacial',cue:inPort,
    steps:{current:portRings,total:port.rings.length}};
}

export function getGuideHeading(position:Position,target:Position,cameraYaw:number) {
  const dx=target.x-position.x,dz=target.z-position.z;
  return { angle:Math.atan2(dx,-dz)+cameraYaw, near:Math.hypot(dx,dz)<2.6 };
}
