import { randomInt, randomUUID } from 'node:crypto';
import { Router, type Request } from 'express';

const router = Router();
const common = ['espinhoso','martelaca','lancaChamas','cabecaDura'];
const rare = ['senhorTempo','magico','ostronauti'];
const beacons = [{id:'lava-west',x:305,z:1},{id:'lava-east',x:345,z:1}];
const dragon = {x:338,z:-26};
const inviteLifetime = 15*60_000;
const sessionTimeout = 90*60_000;
const dragonMax = 1540;
type Position = {x:number;y:number;z:number;yaw:number;moving:boolean};
type Player = {token:string;role:'host'|'guest';robot:string|null;rare:boolean;seen:number;pos:Position;
  hp:number;hitAt:number;powerAt:number;shieldUntil:number;strike:number;warp:number;unlockAt:number};
type Room = {id:string;code:string;expires:number;activity:number;host:Player;guest?:Player;
  stage:'waiting'|'choosing'|'playing'|'won';lit:string[];boss:number;attackAt:number;warning?:{x:number;z:number;until:number};changedPhaseAt:number};
const rooms = new Map<string,Room>();
const byToken = new Map<string,Room>();
const quotas = new Map<string,{until:number;count:number}>();

function cleanup(now:number) {
  for (const [code,room] of rooms) {
    if (now-room.activity>sessionTimeout || (room.stage==='waiting'&&now>=room.expires)) {
      rooms.delete(code);
      byToken.delete(room.host.token);
      if (room.guest) byToken.delete(room.guest.token);
    }
  }
  for (const [key,quota] of quotas) if(now>=quota.until) quotas.delete(key);
}
const prune=setInterval(()=>cleanup(Date.now()),60_000);
prune.unref();
const spawn = (role:Player['role']):Position=>({x:role==='host'?299:301,y:0,z:4,yaw:Math.PI,moving:false});
function player(role:Player['role'],now:number):Player {
  return {role,token:randomUUID(),robot:null,rare:role==='host',seen:now,pos:spawn(role),hp:100,
    hitAt:0,powerAt:0,shieldUntil:0,strike:0,warp:0,unlockAt:0};
}
function limit(req:Request, action:string, max:number) {
  const key=(req.ip??'')+'/'+action, now=Date.now();
  const entry=quotas.get(key);
  if (!entry || now>=entry.until) {quotas.set(key,{until:now+60_000,count:1});return false;}
  return ++entry.count>max;
}
function state(room:Room,self:Player,now:number) {
  const other=self.role==='host'?room.guest:room.host;
  const view=(p:Player)=>({role:p.role,robot:p.robot,online:now-p.seen<4000,pos:p.pos,hp:p.hp,
    strike:p.strike,warp:p.warp,rare:p.rare});
  return {id:room.id,code:room.code,expires:room.expires,stage:room.stage,me:view(self),peer:other?view(other):null,
    lit:room.lit,boss:room.boss,bossMax:dragonMax,warning:room.warning?{x:room.warning.x,z:room.warning.z}:null, reward:room.stage==='won'?120:0};
}
function near(position:Position,target:{x:number;z:number},distance:number) {
  return Math.hypot(position.x-target.x,position.z-target.z)<=distance;
}
function advance(room:Room,now:number) {
  if (room.stage!=='playing'||room.lit.length<2) return;
  const party=[room.host,room.guest!];
  if(room.warning && now>=room.warning.until){
    for (const p of party) if(now-p.seen<4000&&p.shieldUntil<=now&&p.pos.y<1.6&&near(p.pos,room.warning,3.3)){
      p.hp-=room.boss<=dragonMax/2?35:25;
      if(p.hp<=0){p.hp=100;p.pos=spawn(p.role);p.warp++;}
    }
    room.warning=undefined;
  }
  if (now<room.attackAt || room.warning || now<room.changedPhaseAt+900) return;
  const candidates=party.filter(p=>now-p.seen<4000&&near(p.pos,dragon,20));
  if(!candidates.length) return;
  const target=candidates[Math.floor(now/100)%candidates.length];
  room.warning={x:target.pos.x,z:target.pos.z,until:now+1050};
  room.attackAt=now+(room.boss<=dragonMax/2?2300:3200);
}
function updatePosition(p:Player, raw:unknown, elapsed:number, warp:unknown, recover:boolean) {
  if (!raw || typeof raw!=='object'||warp!==p.warp) return;
  const v=raw as Record<string,unknown>;
  if (![v.x,v.y,v.z,v.yaw].every(x=>typeof x==='number'&&Number.isFinite(x))) return;
  const {x,y,z,yaw}=v as {x:number;y:number;z:number;yaw:number};
  if(x<275||x>375||z< -55||z>39||y<0||y>18) return;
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
      const host=player('host',now);
      const room:Room={id:randomUUID(),code,expires:now+inviteLifetime,activity:now,host,stage:'waiting',lit:[],
        boss:dragonMax,attackAt:0,changedPhaseAt:0};
      rooms.set(code,room);byToken.set(host.token,room);
      res.json({token:host.token,room:state(room,host,now)});
      return;
    }
    const code=typeof body.code==='string'?body.code.replace('-','').trim():'';
    const room=rooms.get(code);
    if(!room || room.stage!=='waiting' || now>=room.expires || room.guest){
      fail(404,'Convite indisponível. Confira os seis números com o Lucca.');return;
    }
    room.guest=player('guest',now);room.activity=now;byToken.set(room.guest.token,room);
    res.json({token:room.guest.token,room:state(room,room.guest,now)});
    return;
  }
  const room=typeof body.token==='string' ? byToken.get(body.token):undefined;
  if(!room || now-room.activity>sessionTimeout || (room.stage==='waiting'&&now>=room.expires)){
    fail(404,'A sala terminou. Crie ou peça um novo convite.');return;
  }
  const p=body.token===room.host.token?room.host:room.guest;
  if(!p||p.token!==body.token){fail(404,'A sala terminou.');return;}
  const elapsed=now-p.seen;
  p.seen=room.activity=now;
  if(action==='leave'){
    if(p.role==='host'||room.stage!=='waiting'){
      rooms.delete(room.code);byToken.delete(room.host.token);
      if(room.guest) byToken.delete(room.guest.token);
    }else{
      byToken.delete(p.token);room.guest=undefined;
    }
    res.json({left:true});return;
  }
  if(action==='approve' || action==='decline'){
    if(p.role!=='host'||!room.guest||room.stage!=='waiting'){fail(409,'Aguardando o convite do Lucca.');return;}
    if(action==='approve') room.stage='choosing';
    else {byToken.delete(room.guest.token);room.guest=undefined;}
  }else if(action==='unlock'){
    if(p.role!=='guest'||room.stage==='waiting'){fail(409,'O Lucca precisa aprovar sua entrada.');return;}
    if(now<p.unlockAt){fail(429,'Espere um pouco antes de tentar de novo.');return;}
    p.unlockAt=now+1500;
    if(body.password!=='LUCCA'){fail(403,'Senha incorreta.');return;}
    p.rare=true;
  }else if(action==='choose'){
    const safe=near(p.pos,{x:300,z:0},8);
    const battling=room.stage==='playing'&&room.lit.length===2&&[room.host,room.guest!].some(member=>near(member.pos,dragon,16));
    if(battling){fail(409,'Terminem a luta antes de trocar de robô.');return;}
    if(room.stage==='waiting'||(room.stage!=='choosing'&&!safe)){fail(409,'Troque de robô no portal.');return;}
    if(!common.includes(body.robot)&&!(p.rare&&rare.includes(body.robot))){fail(403,'Esse robô está trancado.');return;}
    p.robot=body.robot;
  }else if(action==='start'){
    if(p.role!=='host'||room.stage!=='choosing'||!room.host.robot||!room.guest?.robot||now-room.guest.seen>=4000){
      fail(409,'Os dois precisam escolher seus robôs e estar conectados.');return;
    }
    room.stage='playing';room.attackAt=now+3000;
  }else if(action==='move'){
    if(room.stage==='playing'||room.stage==='won') updatePosition(p,body.pose,elapsed,body.warp,body.recover===true);
  }else if(action==='hit'){
    if(!['punch','power','shield'].includes(body.kind)){fail(400,'Golpe inválido.');return;}
    if(room.stage==='playing'&&room.lit.length===2&&now>=room.changedPhaseAt+900){
      const power=body.kind==='power';
      const shield=body.kind==='shield'&&p.robot==='cabecaDura';
      if((power||shield)&&now>=p.powerAt){
        if(shield){p.shieldUntil=now+2700;p.powerAt=now+4800;p.strike++;}
        else if(near(p.pos,dragon,9)&&p.pos.y<3.8){p.powerAt=now+4200;p.strike++;}
        else {res.json({room:state(room,p,now)});return;}
      }else if(power||shield||now<p.hitAt||!near(p.pos,dragon,5.1)||p.pos.y>=2.55){
        res.json({room:state(room,p,now)});return;
      }
      if(!shield){
        p.hitAt=now+310;
        if(!power) p.strike++;
        const before=room.boss;
        room.boss=Math.max(0,before-(power?58:24));
        if(before>dragonMax/2&&room.boss<=dragonMax/2){
          room.boss=dragonMax/2;room.changedPhaseAt=now;room.warning=undefined;room.attackAt=now+1600;
        }
        if(room.boss===0){room.stage='won';room.warning=undefined;}
      }
    }
  }else if(action!=='poll'){fail(400,'Pedido inválido.');return;}
  if(room.stage==='playing' && action==='move'){
    for(const beacon of beacons) if(!room.lit.includes(beacon.id)&&p.pos.y<1.3&&near(p.pos,beacon,1.7)) room.lit.push(beacon.id);
  }
  advance(room,now);
  res.json({room:state(room,p,now)});
});
export default router;
