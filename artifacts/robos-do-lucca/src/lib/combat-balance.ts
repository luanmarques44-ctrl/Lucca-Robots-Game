export function patrolStats(level:number,guard:boolean) {
  return {
    hp:(guard?112:74)+(level-1)*(guard?13:10),
    damage:(guard?19:12)+Math.min(18,(level-1)*1.6),
    speed:guard?2.75:3.35,
    interval:guard?2.25:1.75,
    range:guard?2.75:2.25,
  };
}

export function regionalBossHealth(base:number,level:number,attack:number,rematch:boolean) {
  return Math.round((base*.83+level*29+attack*1.45)*(rematch?1.22:1));
}

export function combatDamage(raw:number,defense:number) {
  return Math.max(1,Math.round(raw*Math.max(.32,100/(100+Math.max(0,defense)*3.4))));
}

export function regionalBossReward(id:number,rematch:boolean) {
  return rematch ? {coins:95+id*35,xp:150+id*55} : {coins:300+id*160,xp:400+id*220};
}


export function regionalBossHit(hp:number,maxHp:number,damage:number,phase:1|2,rematch:boolean) {
  const cap=phase===1?(rematch?.10:.12):(rematch?.075:.09);
  const next=Math.max(phase===1?Math.ceil(maxHp/2):0,hp-Math.max(1,Math.min(damage,Math.floor(maxHp*cap))));
  return {hp:next, changedPhase:phase===1&&next===Math.ceil(maxHp/2)};
}
