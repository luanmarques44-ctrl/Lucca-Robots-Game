import {useEffect,useRef} from 'react';
import {GameIcon,type IconName} from './GameIcon';
import {regionNames} from './AdventureMap';
import {sideQuests} from '../data/side-quests';
import type {Profile} from '../lib/profile';
import './DiscoveryAlbum.css';

type Discovery = {name:string; icon:IconName; found:boolean; progress?:number};

export function DiscoveryAlbum({world,onClose}:{world:Profile['world'];onClose:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{dialog.current?.showModal();},[]);
  const areas:Discovery[] = regionNames.map((name,i)=>({name,icon:'map',found:world.explored.includes(String(i))}));
  const portals:Discovery[] = regionNames.map((name,i)=>({name,icon:'orbit',found:world.portals.includes(i)}));
  const finds:Discovery[] = [
    {name:'Baú do Tico',icon:'chest',found:world.tower.stage==='done'},
    {name:'Baú de Brasa',icon:'chest',found:world.lavaChestOpened},
    ...sideQuests.map(({id,title,icon})=>({
      name:title,icon,found:world.sideQuests[id]===3,progress:Math.max(0,world.sideQuests[id]-1),
    })),
  ];
  const sections = [
    {title:'Tesouros e missões', entries:finds},
    {title:'Regiões', entries:areas},
    {title:'Portais', entries:portals},
  ];
  const all = [...areas,...portals,...finds];
  return <dialog className="discovery-album" ref={dialog} aria-label="Álbum de Descobertas"
    onCancel={e=>{e.preventDefault();onClose();}} onKeyDown={e=>e.stopPropagation()} onKeyUp={e=>e.stopPropagation()}>
    <header>
      <h2><GameIcon name="album" size={30}/> Álbum de Descobertas</h2>
      <strong aria-label="Total de descobertas">{all.filter(item=>item.found).length}/{all.length}</strong>
      <button type="button" aria-label="Fechar álbum" autoFocus onClick={onClose}><GameIcon name="close" size={28}/></button>
    </header>
    <div className="discovery-scroll">{sections.map(({title,entries})=><section key={title}>
      <h3>{title} <span>{entries.filter(item=>item.found).length}/{entries.length}</span></h3>
      <ul>{entries.map(({name,icon,found,progress})=><li key={name} data-found={found}>
        <GameIcon name={icon} size={30}/>
        <span>{name}</span>
        {progress!==undefined&&!found?<small>{progress}/2</small>:<GameIcon name={found?'check':'lock'} size={18}/>}
      </li>)}</ul>
    </section>)}</div>
  </dialog>;
}
