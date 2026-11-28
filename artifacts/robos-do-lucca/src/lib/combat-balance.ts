export function experienceForLevel(level:number) {
  return Math.floor(75*Math.pow(level,1.58));
}

export function patrolStats(level:number,guard:boolean) {
  return {
    hp:(guard?127:83)+(level-1)*(guard?19:14),
    damage:(guard?25:15)+Math.min(32,(level-1)*2),
    speed:guard?2.75:3.35,
    interval:guard?2.25:1.75,
    range:guard?2.75:2.25,
  };
}

export function patrolExperience(guard:boolean,repeat:boolean) {
  return repeat ? (guard?10:6) : (guard?27:17);
}

export function regionalBossHealth(base:number,level:number,attack:number,rematch:boolean) {
  return Math.round((base*1.16+level*43+attack*2.5)*(rematch?1.35:1));
}

export function combatDamage(raw:number,defense:number) {
  return Math.max(1,Math.round(raw*Math.max(.32,100/(100+Math.max(0,defense)*3.4))));
}

const bossAttacks = {
  melee:{base:29,rank:7,level:1.25,floor:.045},
  blast:{base:49,rank:14,level:2,floor:.105},
  projectile:{base:25,rank:8,level:1.05,floor:.055},
} as const;

export function regionalBossDamage(
  kind:keyof typeof bossAttacks, id:number, phase:1|2, rematch:boolean,
  level:number, maxHp:number, defense:number,
) {
  const attack=bossAttacks[kind];
  const pressure=(phase===2?1.24:1)*(rematch?1.14:1);
  const raw=(attack.base+attack.rank*id+attack.level*level)*pressure;
  return Math.max(combatDamage(raw,defense),Math.round(maxHp*(attack.floor+id*.009)*pressure));
}

export function regionalBossReward(id:number,rematch:boolean) {
  return rematch ? {coins:95+id*35,xp:35+id*14} : {coins:300+id*160,xp:220+id*115};
}

export function regionalBossHit(hp:number,maxHp:number,damage:number,phase:1|2,rematch:boolean,id=0) {
  const cap=(phase===1?.085:.067)-id*.003-(rematch?.008:0);
  const next=Math.max(phase===1?Math.ceil(maxHp/2):0,hp-Math.max(1,Math.min(damage,Math.floor(maxHp*cap))));
  return {hp:next, changedPhase:phase===1&&next===Math.ceil(maxHp/2)};
}
