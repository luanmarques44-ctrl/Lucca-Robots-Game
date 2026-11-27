import type { IconName } from '../components/GameIcon';
import port from '../data/port-quest.json';
import tower from '../data/tower-quest.json';
import { regionAt, towerRoadX } from './exploration';
import type { Profile } from './profile';

type Position = { x:number; z:number };
export type JourneyGuide = {
  target:Position; icon:IconName; label:string; cue:boolean;
  steps?:{ current:number; total:number };
};
type JourneyProgress = Pick<Profile['world'],'stage'|'tower'|'portRings'>;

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
  if (!ring) return null;
  const inPort=regionAt(position.x,position.z)===port.region;
  return {target:ring,icon:'rocket',label:inPort?'Pule pelo anel dourado':'Explore até o Porto Espacial',cue:inPort,
    steps:{current:portRings,total:port.rings.length}};
}

export function getGuideHeading(position:Position,target:Position,cameraYaw:number) {
  const dx=target.x-position.x,dz=target.z-position.z;
  return { angle:Math.atan2(dx,-dz)+cameraYaw, near:Math.hypot(dx,dz)<2.6 };
}
