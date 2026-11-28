import { useEffect, useId, useRef } from 'react';
import './AdventureMap.css';
import {GameIcon} from './GameIcon';

export const regionNames = [
  'Noroeste', 'Torre do Tempo', 'Fortaleza', 'Território Selvagem',
  'Cidade Central', 'Distrito Vulcânico', 'Sudoeste', 'Vale dos Espinhos', 'Porto Espacial',
] as const;

const colors = ['#42717b','#806d99','#756481','#427566','#407c87','#966553','#567b72','#657a4e','#486a8c'];
const accents = ['#a5dddc','#f4d38d','#d6baff','#abe6b4','#a7eeeb','#ffb17e','#c0dbb9','#cdf289','#b4e4ff'];
const landmarks = [
  <path d="m4 21 6-12 4 6 3-9 6 15Zm4-8 2 1 2-1"/>,
  <><path d="M8 23h10l-1-13H9Zm-1-13 6-8 6 8ZM6 23h14"/><circle cx="13" cy="13" r="3.4"/><path d="M13 11v2l1.5.8"/></>,
  <path d="M3 7h3v3h3V7h3v5h3V7h3v3h3V7h2v15h-8v-5h-4v5H3Z"/>,
  <path d="m8 5-5 7h3l-4 6h5v4h2v-4h5l-4-6h3Zm9-3-5 8h3l-3 5h4v7h2v-7h5l-4-5h3Z"/>,
  <><path d="m9 21 2-12h5l2 12ZM8 9l5-5 6 5ZM7 22h13"/><path d="M5 7 1 5m4 6-4 1m20-5 4-2m-4 6 4 1"/></>,
  <path d="m2 22 8-14h6l8 14ZM8 12l4 2 3-3 3 3M12 5l-1-3m5 3 2-3"/>,
  <path d="M2 18q5-7 10-1t12 0M3 22q5-6 10-1t10-1M6 13l4-9 6 10"/>,
  <path d="M11 22v-8H8q-5 0-5-5V6h3v3q0 2 2 2h3V5a2 2 0 0 1 4 0v8h2q2 0 2-2V8h3v4q0 5-5 5h-2v5Z"/>,
  <><path d="M9 17q0-10 9-14 3 9-4 16Zm0-6-5 4 4 2m8-2 2 2-4 5-1-3M8 20l-3 3"/><circle cx="14.8" cy="10" r="1.8"/></>,
];

function center(id:number) {return {x:id%3*100+50,y:Math.floor(id/3)*100+50};}
function mapCoord(world:number) {return Math.max(3,Math.min(297,(world+450)/3));}

interface MapProps { x:number; z:number; visited:string[]; pin:number; onPin:(id:number)=>void; open:boolean; onGroupTravel?:()=>void; onAlbum:()=>void; onOpen:(value:boolean)=>void }

function Chart({x,z,visited,pin,compact}:{x:number;z:number;visited:string[];pin:number;compact:boolean}) {
  const pattern = useId();
  const player = {x:mapCoord(x), y:mapCoord(z)};
  const target = center(pin);
  return <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
    <defs><pattern id={pattern} patternUnits="userSpaceOnUse" width="14" height="14"><path d="m-3 11 14-14m-8 20L17 3" stroke="#9fb5bf" opacity=".11" fill="none" strokeWidth="2"/></pattern></defs>
    {regionNames.map((name,id)=>{
      const pt = center(id), known = visited.includes(String(id));
      return <g key={name} transform={`translate(${pt.x-50} ${pt.y-50})`}>
        <rect width="100" height="100" fill={known?colors[id]:'#314953'} fillOpacity={compact?(known ? .73 : .46):1} stroke="#183644" strokeWidth="2"/>
        {known ? <g fill="none" stroke={accents[id]} opacity=".32" strokeWidth="1.6">
          <path d="M-2 30Q15 29 17 18T37 0M0 40Q21 37 25 21T44 0M67 100Q69 84 80 82T100 63M78 100Q78 92 88 90T100 82"/>
        </g>: <rect width="100" height="100" fill={`url(#${pattern})`}/>}
      </g>;
    })}
    <path d="M150 148Q159 133 157 120L157 83Q156 65 150 50" stroke="#f4d484" opacity=".8" strokeWidth={compact?4:2.5} fill="none" strokeDasharray="4 4"/>
    {regionNames.map((name,id)=>{
      const pt = center(id), known = visited.includes(String(id)), active = pin===id;
      if(compact && !active && !known) return null;
      const scale = compact ? 1.58 : 1.32;
      return <g key={name} transform={`translate(${pt.x} ${pt.y})`}>
        {active && <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#172f40" stroke="#ffda72" strokeWidth={compact?6:3}/>}
        <g transform={`scale(${scale}) translate(-13 -13)`} stroke={active?'#ffda72':known?accents[id]:'#a6b5b8'} strokeWidth="1.8" fill="#243e4b" strokeLinejoin="round" strokeLinecap="round">{landmarks[id]}</g>
      </g>;
    })}
    {Math.hypot(player.x-target.x,player.y-target.y)>27 && <path d={`M${player.x} ${player.y} L${target.x} ${target.y}`} fill="none" stroke="#ffe897" strokeWidth={compact?4:2} strokeDasharray="3 7" opacity=".85"/>}
    <circle cx={player.x} cy={player.y} r={compact?12:6} fill="#1ddbd3" stroke="#092f41" strokeWidth={compact?7:4}/>
    <circle cx={player.x} cy={player.y} r={compact?10:5} fill="#20e0d8" stroke="#fff" strokeWidth={compact?3:2}/>
  </svg>;
}

export function AdventureMap({x,z,visited,pin,onPin,open,onOpen,onAlbum,onGroupTravel}:MapProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mapButton = useRef<HTMLButtonElement>(null);
  const current = Math.min(8,Math.floor(mapCoord(x)/100)+3*Math.floor(mapCoord(z)/100));
  const target = pin >= 0 && pin < regionNames.length ? pin : 4;
  useEffect(()=>{
    const node=dialog.current;
    if(open && node && !node.open) node.showModal();
    if(!open && node?.open) {node.close();mapButton.current?.focus({preventScroll:true});}
  },[open]);
  return <>
    <button className="adventure-mini" ref={mapButton} aria-label="Abrir mapa da aventura" onClick={()=>onOpen(true)}>
      <Chart x={x} z={z} visited={visited} pin={target} compact/>
    </button>
    <dialog className="adventure-atlas" ref={dialog} aria-label="Mapa da aventura" onCancel={e=>{e.preventDefault();onOpen(false);}} onKeyDown={e=>e.stopPropagation()} onKeyUp={e=>e.stopPropagation()}>
      {open&&<div className="adventure-atlas-inner">
        <div className="adventure-chart">
          <Chart x={x} z={z} visited={visited} pin={target} compact={false}/>
          <div className="adventure-targets">
            {regionNames.map((name,id)=><button key={name} aria-pressed={id===target} aria-label={`Marcar ${name}`} onClick={()=>onPin(id)}/>)}
          </div>
        </div>
        <section className="adventure-map-key">
          <button className="adventure-close" autoFocus aria-label="Fechar mapa" onClick={()=>onOpen(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
          <h2>Mapa</h2>
          <p><i className="adventure-player-dot"/> {regionNames[current]}</p>
          <div className="adventure-destination" aria-live="polite"><small>Destino</small><svg viewBox="0 0 26 26" aria-hidden="true">{landmarks[target]}</svg><strong>{regionNames[target]}</strong></div>
          <button type="button" className="adventure-back adventure-album-trigger" onClick={onAlbum}
            aria-label="Abrir álbum de descobertas"><GameIcon name="album" size={28}/></button>
          {onGroupTravel&&<button type="button" className="adventure-back" onClick={onGroupTravel}>
            <GameIcon name="orbit" size={25}/> Viajar em grupo
          </button>}
          <button className="adventure-back adventure-return" onClick={()=>onOpen(false)}>Voltar ao jogo</button>
        </section>
      </div>}
    </dialog>
  </>;
}
