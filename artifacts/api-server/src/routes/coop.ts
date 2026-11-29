import { randomInt, randomUUID } from 'node:crypto';
import { Router, type Request } from 'express';
import { portalPoint as portal } from '../game/patrol-points.js';
import { advancePatrols, createPatrols, hitPatrols, visiblePatrols } from '../game/coop-patrols.js';

const router = Router();
const common = ['espinhoso','martelaca','lancaChamas','cabecaDura'];
const rare = ['senhorTempo','magico','ostronauti'];
const bosses = [
  {region:5,x:338,z:-26,hp:1540,beacons:[{id:'lava-west',x:305,z:1},{id:'lava-east',x:345,z:1}]},
  {region:8,x:265,z:270,hp:1770,beacons:[]},
  {region:7,x:42,z:281,hp:2040,beacons:[{id:'vale-west',x:-7,z:285},{id:'vale-center',x:15,z:284},{id:'vale-east',x:24,z:278}]},
  {region:1,x:37,z:-325,hp:2330,beacons:[]},
  {region:2,x:339,z:-327,hp:2770,beacons:[]},
];
function canFight(room:Room) {
  return room.stage==='playing' && !!bosses[room.bossId] &&
    bosses[room.bossId].beacons.every(beacon=>room.lit.includes(beacon.id));
}
const inviteLifetime = 15*60_000;
const sessionTimeout = 90*60_000;
const capacity = 4;
type Position = {x:number;y:number;z:number;yaw:number;moving:boolean};
type Player = {token:string;slot:number;approved:boolean;role:'host'|'guest';robot:string|null;rare:boolean;seen:number;pos:Position;
  hp:number;hitAt:number;powerAt:number;shieldUntil:number;strike:number;warp:number;unlockAt:number};
type Room = {patrols:ReturnType<typeof createPatrols>;patrolDefeats:number;patrolTick:number;id:string;code:string;expires:number;activity:number;host:Player;guests:Player[];region:number;bossId:number;bossMax:number;wins:{id:string;boss:number}[];
  stage:'waiting'|'choosing'|'playing'|'won';lit:string[];boss:number;attackAt:number;warning?:{x:number;z:number;until:number};changedPhaseAt:number};
const rooms = new Map<string,Room>();
const byToken = new Map<string,Room>();
const quotas = new Map<string,{until:number;count:number}>();
const inLobby = (room:Room) => room.stage==='waiting'||room.stage==='choosing';
const members = (room:Room) => [room.host,...room.guests];

function closeRoom(room:Room) {
  rooms.delete(room.code);
  for (const member of members(room)) byToken.delete(member.token);
}

function cleanup(now:number) {
  for (const room of rooms.values()) {
    if (now-room.activity>sessionTimeout || (room.stage==='waiting'&&now>=room.expires)) closeRoom(room);
  }
  for (const [key,quota] of quotas) if(now>=quota.until) quotas.delete(key);
}
const prune=setInterval(()=>cleanup(Date.now()),60_000);
prune.unref();
function spawn(slot:number,region=5):Position {
  const point=portal(region);
  return {x:point.x+(slot%2?1:-1),y:0,z:point.z+4+Math.floor(slot/2)*1.7,yaw:Math.PI,moving:false};
}
function startRegion(room:Room,region:number,now:number) {
  room.region=region;
  room.patrolTick=now;
  room.bossId=bosses.findIndex(boss=>boss.region===region);
  room.bossMax=2*Math.round((bosses[room.bossId]?.hp??0)*(1+(members(room).length-2)*.35)/2);
  room.boss=room.bossMax;
  room.stage='playing';
  room.attackAt=now+3000;room.changedPhaseAt=0;room.warning=undefined;
  for(const p of members(room)){
    p.pos=spawn(p.slot,region);p.hp=100;p.shieldUntil=0;p.warp++;
  }
}
function player(slot:number,now:number):Player {
  const host=slot===0;
  return {slot,approved:host,role:host?'host':'guest',token:randomUUID(),robot:null,rare:host,seen:now,pos:spawn(slot),hp:100,
    hitAt:0,powerAt:0,shieldUntil:0,strike:0,warp:0,unlockAt:0};
}
function limit(req:Request, action:string, max:number) {
  const key=(req.ip??'')+'/'+action, now=Date.now();
  const entry=quotas.get(key);
  if (!entry || now>=entry.until) {quotas.set(key,{until:now+60_000,count:1});return false;}
  return ++entry.count>max;
}
function state(room:Room,self:Player,now:number) {
  const view=(p:Player)=>({slot:p.slot,approved:p.approved,role:p.role,robot:p.robot,online:now-p.seen<4000,pos:p.pos,hp:p.hp,
    strike:p.strike,warp:p.warp,rare:p.rare});
  const peers=members(room).filter(p=>p!==self&&(self.role==='host'||p.approved)).map(view);
  const stage=self.approved?room.stage:'waiting';
  return {id:room.id,code:room.code,expires:room.expires,capacity,stage,region:room.region,bossId:room.bossId,bossReady:canFight(room),wins:room.wins,patrols:self.approved&&!inLobby(room)?visiblePatrols(room.patrols,self.pos):[],patrolDefeats:room.patrolDefeats,me:view(self),peers,peer:peers[0]??null,
    lit:room.lit,boss:room.boss,bossMax:room.bossMax,warning:room.warning?{x:room.warning.x,z:room.warning.z}:null,reward:room.stage==='won'?120:0};
}
function near(position:Position,target:{x:number;z:number},distance:number) {
  return Math.hypot(position.x-target.x,position.z-target.z)<=distance;
}
function damagePlayer(room:Room,p:Player,amount:number) {
  p.hp-=amount;
  if(p.hp<=0){p.hp=100;p.pos=spawn(p.slot,room.region);p.warp++;}
}
function advance(room:Room,now:number) {
  if(!inLobby(room)&&now-room.patrolTick>=50){
    const party=members(room);
    advancePatrols(room.patrols,party,now,Math.min(.25,(now-room.patrolTick)/1000),(slot,amount)=>{
      const player=party.find(p=>p.slot===slot);
      if(player)damagePlayer(room,player,amount);
    });
    room.patrolTick=now;
  }
  if (!canFight(room)) return;
  const boss=bosses[room.bossId];
  const party=members(room);
  if(room.warning && now>=room.warning.until){
    for (const p of party) if(now-p.seen<4000&&p.shieldUntil<=now&&p.pos.y<1.6&&near(p.pos,room.warning,3.3)){
      damagePlayer(room,p,room.boss<=room.bossMax/2?35:25);
    }
    room.warning=undefined;
  }
  if (now<room.attackAt || room.warning || now<room.changedPhaseAt+900) return;
  const candidates=party.filter(p=>now-p.seen<4000&&near(p.pos,boss,20));
  if(!candidates.length) return;
  const target=candidates[Math.floor(now/100)%candidates.length];
  room.warning={x:target.pos.x,z:target.pos.z,until:now+1050};
  room.attackAt=now+(room.boss<=room.bossMax/2?2300:3200);
}
function updatePosition(p:Player, raw:unknown, elapsed:number, warp:unknown, recover:boolean) {
  if (!raw || typeof raw!=='object'||warp!==p.warp) return;
  const v=raw as Record<string,unknown>;
  if (![v.x,v.y,v.z,v.yaw].every(x=>typeof x==='number'&&Number.isFinite(x))) return;
  const {x,y,z,yaw}=v as {x:number;y:number;z:number;yaw:number};
  if(Math.abs(x)>450||Math.abs(z)>450||y<0||y>300) return;
  const bank= recover && p.pos.x>=308 && p.pos.x<=344 && Math.abs(p.pos.z)<=12 &&
    (x===309.5||x===342.5)&&y===0&&z===0;
  if(!bank && Math.hypot(p.pos.x-x,p.pos.z-z)>Math.min(38,4+22*elapsed/1000)) return;
  p.pos={x,y,z,yaw:yaw%(Math.PI*2),moving:v.moving===true};
}

router.post('/coop',(req,res)=>{
  const body=req.body;
  if (!body||typeof body!=='object') {res.status(400).json({error:'Pedido inválido.'});return;}
  const now=Date.now(), action=body.action;
  const fail=(status:number,error:string)=>res.status(status).json({error});
  res.set('Cache-Control','no-store');
  if(action==='create'||action==='join'){
    const creating=action==='create';
    if(limit(req,action,creating?6:18)){fail(429,'Espere um pouco antes de tentar de novo.');return;}
    cleanup(now);
    if(creating){
      if(rooms.size>=2000){fail(503,'O terminal está cheio. Tente mais tarde.');return;}
      let code:string;
      do{code=String(randomInt(0,1_000_000)).padStart(6,'0');}while(rooms.has(code));
      const host=player(0,now);
      const room:Room={id:randomUUID(),code,expires:now+inviteLifetime,activity:now,host,guests:[],region:5,bossId:0,wins:[],stage:'waiting',lit:[],
        patrols:[],patrolDefeats:0,patrolTick:now,bossMax:bosses[0].hp,boss:bosses[0].hp,attackAt:0,changedPhaseAt:0};
      rooms.set(code,room);byToken.set(host.token,room);
      res.json({token:host.token,room:state(room,host,now)});
      return;
    }
    const code=typeof body.code==='string'?body.code.replace('-','').trim():'';
    const room=rooms.get(code);
    if(!room || !inLobby(room) || now>=room.expires){
      fail(404,'Convite indisponível. Confira os seis números com o Lucca.');return;
    }
    const slot=[1,2,3].find(candidate=>!room.guests.some(guest=>guest.slot===candidate));
    if(slot===undefined){fail(409,'A sala já tem quatro jogadores.');return;}
    const guest=player(slot,now);
    room.guests.push(guest);room.activity=now;byToken.set(guest.token,room);
    res.json({token:guest.token,room:state(room,guest,now)});
    return;
  }
  const room=typeof body.token==='string' ? byToken.get(body.token):undefined;
  if(!room || now-room.activity>sessionTimeout || (room.stage==='waiting'&&now>=room.expires)){
    fail(404,'A sala terminou. Crie ou peça um novo convite.');return;
  }
  const p=members(room).find(member=>member.token===body.token);
  if(!p||p.token!==body.token){fail(404,'A sala terminou.');return;}
  const elapsed=now-p.seen;
  p.seen=room.activity=now;
  if(action==='leave'){
    if(p.role==='host')closeRoom(room);
    else {
      byToken.delete(p.token);
      room.guests=room.guests.filter(guest=>guest!==p);
    }
    res.json({left:true});return;
  }
  if(action==='approve' || action==='decline'){
    const pending=room.guests.filter(guest=>!guest.approved);
    const guest=body.slot===undefined&&pending.length===1?pending[0]:pending.find(member=>member.slot===body.slot);
    if(p.role!=='host'||!guest||!inLobby(room)){fail(409,'Aguardando um convite para aprovar.');return;}
    if(action==='approve') {guest.approved=true;room.stage='choosing';}
    else {byToken.delete(guest.token);room.guests=room.guests.filter(member=>member!==guest);}
  }else if(action==='unlock'){
    if(p.role!=='guest'||!p.approved){fail(409,'O Lucca precisa aprovar sua entrada.');return;}
    if(now<p.unlockAt){fail(429,'Espere um pouco antes de tentar de novo.');return;}
    p.unlockAt=now+1500;
    if(body.password!=='LUCCA'){fail(403,'Senha incorreta.');return;}
    p.rare=true;
  }else if(action==='choose'){
    const cell=(v:number)=>Math.min(2,Math.max(0,Math.floor((v+450)/300)));
    const safe=near(p.pos,portal(cell(p.pos.z)*3+cell(p.pos.x)),8);
    const battling=canFight(room)&&members(room).some(member=>now-member.seen<4000&&near(member.pos,bosses[room.bossId],16));
    if(battling){fail(409,'Terminem a luta antes de trocar de robô.');return;}
    if(!p.approved){fail(409,'O Lucca precisa aprovar sua entrada.');return;}
    if(!inLobby(room)&&!safe){fail(409,'Troque de robô no portal.');return;}
    if(!common.includes(body.robot)&&!(p.rare&&rare.includes(body.robot))){fail(403,'Esse robô está trancado.');return;}
    p.robot=body.robot;
  }else if(action==='start'){
    const party=members(room);
    if(p.role!=='host'||!inLobby(room)||party.length<2||party.some(member=>!member.approved||!member.robot||now-member.seen>=4000)){
      fail(409,'Todos precisam estar conectados e escolher seus robôs.');return;
    }
    room.patrols=createPatrols(party.length);
    startRegion(room,5,now);
  }else if(action==='travel'){
    if(p.role!=='host'||inLobby(room)||!Number.isInteger(body.region)||body.region<0||body.region>8){
      fail(409,'Só quem criou a sala pode escolher a viagem no mapa.');return;
    }
    startRegion(room,body.region,now);
  }else if(action==='move'){
    if(room.stage==='playing'||room.stage==='won') updatePosition(p,body.pose,elapsed,body.warp,body.recover===true);
  }else if(action==='hit'){
    if(body.kind==='shield'&&p.robot!=='cabecaDura'){fail(400,'Este robô não tem escudo.');return;}
    if(!['punch','power','shield'].includes(body.kind)){fail(400,'Golpe inválido.');return;}
    if(!inLobby(room)){
      const power=body.kind==='power', shield=body.kind==='shield';
      if(shield&&now>=p.powerAt){
        p.shieldUntil=now+2700;p.powerAt=now+4800;p.strike++;
      }else if(!shield&&now>=(power?p.powerAt:p.hitAt)){
        const boss=bosses[room.bossId];
        const hitBoss=body.boss!==false&&canFight(room)&&now>=room.changedPhaseAt+900&&
          near(p.pos,boss,power?9:5.1)&&p.pos.y<(power?3.8:2.55);
        const defeats=hitPatrols(room.patrols,p,body.targets,power,now);
        if(hitBoss||defeats!==null){
          p.strike++;p.hitAt=now+310;
          if(power)p.powerAt=now+4200;
          room.patrolDefeats+=defeats??0;
        }
        if(hitBoss){
          const before=room.boss;
          room.boss=Math.max(0,before-(power?58:24));
          if(before>room.bossMax/2&&room.boss<=room.bossMax/2){
            room.boss=room.bossMax/2;room.changedPhaseAt=now;room.warning=undefined;room.attackAt=now+1600;
          }
          if(room.boss===0){
            room.stage='won';room.warning=undefined;
            if(!room.wins.some(win=>win.boss===room.bossId)){
              room.wins.push({id:room.bossId===0?room.id:randomUUID(),boss:room.bossId});
            }
          }
        }
      }
    }
  }else if(action!=='poll'){fail(400,'Pedido inválido.');return;}
  if(room.stage==='playing' && action==='move'){
    for(const beacon of bosses[room.bossId]?.beacons??[]) if(!room.lit.includes(beacon.id)&&p.pos.y<1.3&&near(p.pos,beacon,1.7)) room.lit.push(beacon.id);
  }
  advance(room,now);
  res.json({room:state(room,p,now)});
});
export default router;
