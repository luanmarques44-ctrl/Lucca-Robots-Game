import {useCallback,useEffect,useRef,useState} from 'react';
import type { ClassId } from './profile';
import type { PatrolSnapshot } from '../../../api-server/src/game/coop-patrols.js';
import type { BeaconId } from '../data/lair-missions';

export const friendsTerminalPoint = {x:4.6,z:4.4};
const pagesCoopApi='https://robos-do-lucca-salas.onrender.com/api/coop';
export const coopApi = import.meta.env.VITE_COOP_API_URL ||
  (import.meta.env.DEV ? '/api/coop' : import.meta.env.BASE_URL==='/Lucca-Robots-Game/' ? pagesCoopApi : '');
const sessionKey='rdl:friends-room';

export type Pose = {x:number;y:number;z:number;yaw:number;moving:boolean};
type Player = {slot:number;approved:boolean;role:'host'|'guest';robot:ClassId|null;online:boolean;pos:Pose;hp:number;rare:boolean;strike:number;warp:number};
export type Room = {id:string;code:string;expires:number;stage:'waiting'|'choosing'|'playing'|'won';capacity:number;region:number;bossId:number;bossReady:boolean;wins:{id:string;boss:number}[];me:Player;peers:Player[];
  patrols?:PatrolSnapshot[];patrolDefeats?:number;lit:BeaconId[];boss:number;bossMax:number;warning:{x:number;z:number}|null;reward:number};
type Hit = {kind:'punch'|'power'|'shield';targets?:number[];boss?:boolean};
export type CoopFrame = {room:Room|null;pose:Pose|null;hits:Hit[];recover?:Pose;connected:boolean};

class RoomError extends Error {
  constructor(message:string, readonly status:number){super(message);}
}

async function request(data:Record<string,unknown>) {
  const initialAction=data.action==='create'||data.action==='join';
  const response=await fetch(coopApi,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),
    cache:'no-store',signal:AbortSignal.timeout(initialAction?75000:5000)});
  const result=await response.json();
  if(!response.ok)throw new RoomError(result.error||'Não foi possível entrar na sala.',response.status);
  return result as {room?:Room;token?:string};
}
function reuseToken() {
  try {return sessionStorage.getItem(sessionKey);} catch {return null;}
}

export function useCoop() {
  const token=useRef(coopApi?reuseToken():null);
  const [active,setActive]=useState(!!token.current);
  const [room,setRoom]=useState<Room|null>(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const frame=useRef<CoopFrame>({room:null,pose:null,hits:[],connected:false});
  const sending=useRef(false), manual=useRef(false);
  const reset=useCallback(()=>{
    token.current=null;
    try {sessionStorage.removeItem(sessionKey);} catch { /* Optional storage. */ }
    frame.current={room:null,pose:null,hits:[],connected:false};
    setRoom(null);setActive(false);
  },[]);
  const publish=useCallback((next:Room)=>{
    const current=frame.current;
    current.room=next;current.connected=true;
    setRoom(next);
    setError('');
  },[]);
  const send=useCallback(async(action:string,fields:Record<string,unknown>={})=>{
    if(manual.current)return;
    if(!coopApi){setError('O servidor de salas ainda não está disponível neste endereço.');return;}
    manual.current=true;
    setBusy(true);
    while(sending.current) await new Promise(resolve=>setTimeout(resolve,20));
    sending.current=true;
    try{
      const result=await request({action,...fields,token:token.current});
      if(result.token){
        token.current=result.token;
        try {sessionStorage.setItem(sessionKey,result.token);} catch { /* Optional storage. */ }
        setActive(true);
      }
      if(result.room)publish(result.room);
      if(action==='leave')reset();
    }catch(cause){
      if(cause instanceof RoomError){
        if (cause.status===404 && token.current) reset();
        setError(cause.message);
      }else{
        if(action==='leave') reset();
        setError('Sem conexão com o terminal. Tente novamente.');
      }
    }finally {sending.current=false;manual.current=false;setBusy(false);}
  },[publish,reset]);
  useEffect(()=>{
    if(!active)return;
    let timer:number;
    let stopped=false;
    async function tick() {
      const current=frame.current;
      if(!token.current||sending.current||manual.current){schedule();return;}
      sending.current=true;
      try{
        const hit=current.hits.shift();
        const pose=current.pose;
        const recover=current.recover;
        current.recover=undefined;
        const fields=hit?{action:'hit',...hit}:recover?{action:'move',pose:recover,recover:true,warp:current.room?.me.warp}:
          pose?{action:'move',pose,warp:current.room?.me.warp}:{action:'poll'};
        const result=await request({...fields,token:token.current});
        if(!stopped&&result.room)publish(result.room);
      }catch(cause){
        if(stopped)return;
        if(cause instanceof RoomError&&cause.status===404){reset();setError(cause.message);return;}
        current.connected=false;
        setError('Reconectando…');
      }finally {sending.current=false;schedule();}
    }
    function schedule(){
      if(!stopped) timer=window.setTimeout(tick,frame.current.pose?100:500);
    }
    schedule();
    return()=>{stopped=true;clearTimeout(timer);};
  },[active,publish,reset]);
  return {room,active,busy,error,frame,send};
}

export function coopHit(frame:CoopFrame,kind:Hit['kind'],targets?:number[],boss?:boolean) {
  if(frame.connected&&frame.hits.length<2)frame.hits.push({kind,targets,boss});
}
