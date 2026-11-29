import { patrolPoints } from './patrol-points.js';

export type PatrolSnapshot={id:number;x:number;z:number;yaw:number;hp:number;maxHp:number;walking:boolean;windup:boolean;strike:number};
type Patrol=PatrolSnapshot & {attackAt:number;impactAt:number;target:number;respawnAt:number};
type Position={x:number;y:number;z:number};
type Fighter={slot:number;seen:number;pos:Position;shieldUntil:number};

const distance=(a:{x:number;z:number},b:{x:number;z:number})=>Math.hypot(a.x-b.x,a.z-b.z);
const onGround=(p:Fighter)=>p.pos.y<1.9;
const nearHome=(p:Fighter,npc:Patrol)=>distance(p.pos,patrolPoints[npc.id])<19;
export const visiblePatrols=(patrols:Patrol[],position:Position):PatrolSnapshot[]=>patrols
  .filter(npc=>distance(patrolPoints[npc.id],position)<68)
  .map(({id,x,z,yaw,hp,maxHp,walking,windup,strike})=>({id,x,z,yaw,hp,maxHp,walking,windup,strike}));

export function createPatrols(groupSize:number):Patrol[] {
  return patrolPoints.map(({x,z,guard},id)=>{
    const maxHp=Math.round((guard?150:105)*(1+(groupSize-2)*.2));
    return {id,x,z,maxHp,hp:maxHp,yaw:0,walking:false,windup:false,strike:0,
      attackAt:0,impactAt:0,target:-1,respawnAt:0};
  });
}

export function hitPatrols(patrols:Patrol[],source:Fighter,targets:unknown,power:boolean,now:number):number|null {
  if(!Array.isArray(targets)||source.pos.y>=(power?3.5:2.2))return null;
  const reachable=patrols.filter(npc=>npc.hp>0 && targets.includes(npc.id) &&
    distance(source.pos,npc)<=(power?18.5:3.55));
  if(!reachable.length)return null;
  let defeats=0;
  for(const npc of reachable){
    npc.hp=Math.max(0,npc.hp-(power?52:24));
    if(npc.hp===0){
      npc.respawnAt=now+28_000;
      npc.impactAt=0;npc.walking=false;npc.windup=false;
      defeats++;
    }
  }
  return defeats;
}

export function advancePatrols(patrols:Patrol[],party:Fighter[],now:number,dt:number,damage:(slot:number,amount:number)=>void) {
  const online=party.filter(p=>now-p.seen<4000);
  for(const npc of patrols){
    const home=patrolPoints[npc.id];
    const nearby=online.filter(p=>nearHome(p,npc));
    if(npc.hp===0){
      if(now>=npc.respawnAt&&!nearby.some(p=>distance(p.pos,home)<7)){
        Object.assign(npc,{x:home.x,z:home.z,hp:npc.maxHp,attackAt:now+800});
      }
      continue;
    }
    const range=home.guard?2.7:2.35;
    if(npc.impactAt){
      if(now<npc.impactAt)continue;
      npc.impactAt=0;npc.windup=false;npc.strike++;
      const target=nearby.find(p=>p.slot===npc.target);
      if(target&&onGround(target)&&target.shieldUntil<=now&&distance(target.pos,npc)<=range+.3){
        damage(target.slot,home.guard?16:11);
      }
      continue;
    }
    let nearest:Fighter|undefined, gap=13;
    for(const p of nearby){
      const d=distance(p.pos,npc);
      if(d<gap){nearest=p;gap=d;}
    }
    const target=nearest?.pos??home;
    const remaining=distance(target,npc);
    npc.walking=false;
    if(remaining>.1)npc.yaw=Math.atan2(target.x-npc.x,target.z-npc.z);
    if(nearest&&gap<=range&&onGround(nearest)&&now>=npc.attackAt){
      npc.target=nearest.slot;npc.walking=false;npc.windup=true;
      npc.impactAt=now+(home.guard?600:450);
      npc.attackAt=now+(home.guard?1900:1650);
      continue;
    }
    if(remaining<=(nearest?range-.25:.2))continue;
    const step=Math.min(remaining,(nearest?3:2)*dt);
    const x=npc.x+(target.x-npc.x)*step/remaining;
    const z=npc.z+(target.z-npc.z)*step/remaining;
    if(distance({x,z},home)>17 || (x>310&&x<342&&Math.abs(z)<12))continue;
    npc.x=x;npc.z=z;npc.walking=step>0;
  }
}
