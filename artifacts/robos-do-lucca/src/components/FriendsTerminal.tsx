import {useEffect,useRef,useState} from 'react';
import { GameIcon } from './GameIcon';
import { MENU_CHAR_ORDER, CHARACTER_DATA } from '../data/characters';
import { robotPortraitUrl } from '../data/robot-portraits';
import type { ClassId } from '../lib/profile';
import type { Room } from '../lib/coop';
import './FriendsTerminal.css';

export function FriendsTerminal({room,busy,error,onAction,onClose}:{
  room:Room|null;busy:boolean;error:string;onAction:(action:string,fields?:Record<string,unknown>)=>void;onClose:()=>void;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [code,setCode]=useState('');
  const [password,setPassword]=useState('');
  const [join,setJoin]=useState(false);
  const [unlock,setUnlock]=useState(false);
  const [copied,setCopied]=useState(false);
  useEffect(()=>{dialog.current?.showModal();},[]);
  const host=room?.me.role==='host';
  const lobby=room?.stage==='waiting'||room?.stage==='choosing';
  const pending=room?.peers.filter(peer=>!peer.approved)??[];
  const ready=!!room?.me.robot&&room.peers.length>0&&room.peers.every(peer=>peer.approved&&peer.online&&peer.robot);
  const invite=room?.code.replace(/^(\d{3})(\d{3})$/,'$1-$2') ?? '';
  return <dialog ref={dialog} className="friends-terminal" aria-label="Terminal de Amigos"
    onCancel={event=>{event.preventDefault();onClose()}}
    onKeyDown={event=>event.stopPropagation()} onKeyUp={event=>event.stopPropagation()}>
    <header><h2><GameIcon name="computer" size={28}/> Terminal de Amigos</h2>
      <button type="button" aria-label="Fechar terminal" onClick={onClose}><GameIcon name="close" size={26}/></button>
    </header>
    <div className="friends-terminal-content">
    {!room ? <>
      {join ? <form onSubmit={e=>{e.preventDefault();if(code.length===6)onAction('join',{code})}}>
        <label>Digite os seis números <input aria-label="Código do convite" value={code} autoComplete="off" inputMode="numeric"
          onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,6))}/></label>
        <button disabled={busy||code.length!==6}><GameIcon name="play" size={22}/> Entrar</button>
      </form> : <div className="friends-actions">
        <button onClick={()=>onAction('create')} disabled={busy}><GameIcon name="plus" size={24}/> Criar convite</button>
        <button onClick={()=>setJoin(true)}><GameIcon name="play" size={22}/> Entrar com código</button>
      </div>}
    </> : <>
      {host&&lobby&&<>
      <div className="friends-code"><output aria-label="Código do convite">{invite}</output>
        <button type="button" aria-label={copied?'Código copiado':'Copiar código'} onClick={async()=>{
          try{await navigator.clipboard.writeText(invite);setCopied(true);}catch{setCopied(false);}
        }}><GameIcon name={copied?'check':'copy'} size={26}/></button>
      </div>
      <p>{1+room.peers.length}/{room.capacity} jogadores · Convite válido por 15 minutos</p>
      {pending.map(peer=><div key={peer.slot} className="friends-actions friends-approval">
        <span>Convidado {peer.slot}</span>
        <button onClick={()=>onAction('approve',{slot:peer.slot})} disabled={busy} aria-label={`Aprovar convidado ${peer.slot}`}><GameIcon name="check" size={26}/> Aprovar</button>
        <button onClick={()=>onAction('decline',{slot:peer.slot})} disabled={busy} aria-label={`Recusar convidado ${peer.slot}`}><GameIcon name="close" size={26}/> Recusar</button>
      </div>)}
      </>}
      {!room.me.approved?<p role="status">Esperando o Lucca aprovar a entrada.</p>:<>
      <p>{lobby?'Escolha seu robô':'Trocar no portal'}</p>
      <div className="friends-robots">
        {MENU_CHAR_ORDER.map((id:ClassId)=>{
          const rare=id==='ostronauti'||id==='magico'||id==='senhorTempo';
          const locked=rare&&!room.me.rare;
          const name=CHARACTER_DATA[id].name;
          return <button key={id} type="button" aria-label={name} aria-pressed={room.me.robot===id}
            onClick={()=>locked?setUnlock(true):onAction('choose',{robot:id})} disabled={busy}>
            <img src={robotPortraitUrl(id)} alt="" draggable={false}/>
            {locked&&<GameIcon name="lock" size={19}/>} <span>{name}</span>
          </button>;
        })}
      </div>
      {unlock&&!room.me.rare&&<form onSubmit={e=>{e.preventDefault();onAction('unlock',{password})}}>
        <label>Senha dos robôs raros <input aria-label="Senha dos robôs raros" type="password"
          value={password} onChange={e=>setPassword(e.target.value)} autoCapitalize="characters" autoComplete="off"/></label>
        <button disabled={busy||!password}><GameIcon name="lock" size={22}/> Liberar</button>
      </form>}
      {lobby&&<p role="status">{[room.me,...room.peers].filter(peer=>peer.online&&peer.robot).length} de {1+room.peers.length} prontos</p>}
      {host&&lobby&&<button type="button" disabled={busy||!ready} onClick={()=>onAction('start')}>
        <GameIcon name="play" size={25}/> Começar em grupo
      </button>}
      </>}
    </>}
    {busy&&!room&&!error&&<p role="status">Conectando ao servidor de salas…</p>}
    {error&&<p role="status" className="friends-error">{error}</p>}
    {room&&<button type="button" className="friends-leave" disabled={busy} onClick={()=>onAction('leave')}>
      <GameIcon name="exit" size={22}/> Sair da sala</button>}
    </div>
  </dialog>;
}
