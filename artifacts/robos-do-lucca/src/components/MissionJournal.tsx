import { useEffect, useRef } from 'react';
import { GameIcon, type IconName } from './GameIcon';
import type { Profile } from '../lib/profile';
import port from '../data/port-quest.json';
import tower from '../data/tower-quest.json';

export function activeMission(world:Profile['world']) {
  const mission=(icon:IconName,title:string,goal:string,voice:string,region:number|null)=>({icon,title,goal,voice,region});
  if(world.stage!=='lit') {
    const objective={arrival:'Fale com a Lumi',cell:'Pegue a célula com um salto duplo',return:'Leve a célula até a Lumi'}[world.stage];
    return mission('bolt','Praça do Farol',objective,objective,null);
  }
  if(world.tower.stage!=='done') {
    const objective={offer:'Encontre o Tico na Torre',collect:'Engrenagens '+world.tower.gears.length+'/'+tower.gears.length,
      turnIn:'Entregue as engrenagens ao Tico',chest:'Abra o baú do Tico'}[world.tower.stage];
    return mission('clock',tower.title,objective,world.tower.stage==='collect'?tower.collect:objective,1);
  }
  if(world.portRings<port.rings.length) {
    const goal=world.explored.includes(String(port.region))?'Anéis '+world.portRings+'/'+port.rings.length:'Vá ao Porto Espacial';
    return mission('rocket',port.title,goal,port.instructions,port.region);
  }
  return mission('check',port.title,'Pista acesa!','A pista está acesa. Você pode continuar explorando o mapa.',null);
}

export function MissionJournal({world,onClose,onVoice,onPin}:{world:Profile['world'];onClose:()=>void;onVoice:(text:string)=>void;onPin:(id:number)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{dialog.current?.showModal();},[]);
  const mission=activeMission(world);
  return <dialog ref={dialog} className="mission-journal" aria-label="Diário de Missões"
    onCancel={event=>{event.preventDefault();onClose();}}
    onKeyDown={event=>event.stopPropagation()} onKeyUp={event=>event.stopPropagation()}>
    <button className="game-toolbar-button journal-close" autoFocus onClick={onClose} aria-label="Fechar diário"><GameIcon name="close" size={22}/></button>
    <h2>Diário de Missões</h2>
    <strong><GameIcon name={mission.icon} size={26}/> {mission.title}</strong>
    <p>{mission.goal}</p>
    <div className="journal-actions">
      <button className="game-toolbar-button" onClick={()=>onVoice(mission.goal+'. '+mission.voice)}><GameIcon name="volume" size={24}/> Ouvir</button>
      {mission.region!==null&&<button className="game-toolbar-button" onClick={()=>{onPin(mission.region!);onClose();}}><GameIcon name="map" size={24}/> Marcar destino</button>}
    </div>
  </dialog>;
}
