import type {IconName} from '../components/GameIcon';

export const beaconIds = ['lava-west','lava-east','vale-west','vale-center','vale-east'] as const;
export type BeaconId = typeof beaconIds[number];
type Beacon = {id:BeaconId; x:number; z:number};
type LairMission = {
  boss:number; region:number; label:string; line:string; unlocked:string; icon:IconName; color:number;
  beacons:readonly Beacon[];
};
export const lairMissions = [
  {boss:0,region:5,label:'Acenda os dois faróis da lava',icon:'flame',color:0xffad65,
    line:'Oi! Pode acender os dois faróis, por favor? Siga as luzes azuis da ponte.',
    unlocked:'Os dois faróis acenderam! Siga os cristais até o Dragão Mecânico.',
    beacons:[{id:'lava-west',x:305,z:1},{id:'lava-east',x:345,z:1}]},
  {boss:2,region:7,label:'Acenda os três cristais',icon:'gem',color:0xf5a4ff,
    line:'Olá! Pode acender os três cristais do vale, por favor? Passe bem perto de cada um.',
    unlocked:'Os três cristais acenderam! Siga a seta até o Titã de Ferro.',
    beacons:[{id:'vale-west',x:-7,z:285},{id:'vale-center',x:15,z:284},{id:'vale-east',x:24,z:278}]},
] satisfies readonly LairMission[];

export function missionCleared(mission:LairMission,lit:readonly BeaconId[]) {
  return mission.beacons.every(beacon=>lit.includes(beacon.id));
}

const lavaMission = lairMissions.find(mission=>mission.boss===0);
export function volcanicCacheUnlocked(lit:readonly BeaconId[],defeated:readonly number[]) {
  return defeated.includes(0) || (lavaMission!==undefined && missionCleared(lavaMission,lit));
}
