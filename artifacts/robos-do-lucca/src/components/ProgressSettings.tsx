import { useRef, useState } from 'react';
import { exportCode, importCode, newProfile, type Profile } from '../lib/profile';
import { GameIcon } from './GameIcon';

interface Props {profile:Profile; onSave:(p:Partial<Profile>)=>Promise<void>; close:()=>void}
export function ProgressSettings({profile,onSave,close}:Props) {
  const [nickname,setNickname] = useState(profile.nickname);
  const [adult,setAdult] = useState(false);
  const [answer,setAnswer] = useState('');
  const [message,setMessage] = useState('');
  const [code,setCode] = useState('');
  const [candidate,setCandidate] = useState<Profile|null>(null);
  const [reset,setReset] = useState(false);
  const [busy,setBusy] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  async function apply(patch:Partial<Profile>,text:string) {
    setBusy(true);
    try { await onSave(patch);setCandidate(null);setReset(false);setCode('');setNickname(patch.nickname ?? nickname);setMessage(text); }
    catch { setMessage('Falha ao gravar o progresso. Tente novamente.'); }
    finally { setBusy(false); }
  }
  return <div className="progress-backdrop"><section className="progress-settings" role="dialog" aria-modal="true" aria-label="Configurações">
    <header><h2><GameIcon name="settings"/> Configurações</h2><button aria-label="Fechar" onClick={close}><GameIcon name="close"/></button></header>
    <form onSubmit={e=>{e.preventDefault();void apply({nickname:nickname.trim()||'Lucca'},'Nome salvo.');}}>
      <label>Nome no jogo<input maxLength={20} value={nickname} onChange={e=>setNickname(e.target.value)}/></label><button disabled={busy}>Salvar</button>
    </form>
    {!adult ? <form onSubmit={e=>{e.preventDefault();if(answer.trim()==='42'){setAdult(true);setMessage('');}else setMessage('Confira a resposta.');}}>
      <label>Área do responsável · Quanto é 6 × 7?<input inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)}/></label><button>Entrar</button>
    </form> : <>
      <label>Código de progresso<textarea ref={field} value={code} placeholder="Cole aqui para restaurar" onChange={e=>{setCode(e.target.value);setCandidate(null);}}/></label>
      <div className="progress-actions">
        <button onClick={async()=>{const value=exportCode(profile);setCode(value);setCandidate(null);try{await navigator.clipboard.writeText(value);setMessage('Código copiado.');}catch{field.current?.focus();field.current?.select();setMessage('Selecione e copie o código.');}}}>Copiar progresso</button>
        <button disabled={busy||!code.trim()} onClick={()=>{try{setCandidate(importCode(code));setReset(false);setMessage('');}catch{setMessage('Código inválido ou incompatível. Confira se está completo.');}}}>Ler código</button>
        <button disabled={busy} onClick={()=>{setReset(true);setCandidate(null);}}>Apagar progresso</button>
      </div>
      {(reset||candidate)&&<div><p>{candidate ? 'Usar a partida de '+candidate.nickname+' (nível '+candidate.level+', '+candidate.coins+' moedas)?' : 'Apagar a partida atual e começar outra?'}</p>
        <button disabled={busy} onClick={()=>void apply(candidate??newProfile(),candidate?'Partida restaurada.':'Nova partida criada.')}>Confirmar</button>
        <button onClick={()=>{setReset(false);setCandidate(null);}}>Cancelar</button></div>}
    </>}
    {message&&<p role="status">{message}</p>}
  </section></div>;
}
