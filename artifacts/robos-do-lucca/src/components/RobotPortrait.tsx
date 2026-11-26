import {useState} from 'react';
import type {ClassId} from '../lib/profile';
import {CHARACTER_DATA} from '../data/characters';

const images=import.meta.glob<string>('../assets/portraits/*.webp',{
  eager:true,query:'?url',import:'default',
});
const angles=[['frente','Frente'],['perfil','Perfil'],['costas','Costas']] as const;
type Angle=typeof angles[number][0];

export function robotPortraitUrl(id:ClassId,angle:Angle='frente'){
  return images['../assets/portraits/'+id+'-'+angle+'.webp'];
}

export function RobotPortrait({id}:{id:ClassId}){
  const [angle,setAngle]=useState<Angle|'referencia'>('frente');
  const record=CHARACTER_DATA[id];
  const reference=angle==='referencia';
  return <div className="robot-portrait">
    <div className={'robot-portrait-pane'+(reference?' robot-portrait-reference':'')}>
      <img src={reference?record.thumbnail:robotPortraitUrl(id,angle)}
        alt={reference?'Ficha de referência de '+record.name:'Modelo de '+record.name+' em '+angle}
        width={360} height={360} draggable={false}/>
    </div>
    <div className="robot-portrait-angles" aria-label="Vista do personagem">
      {angles.map(([value,label])=><button key={value} className="game-toolbar-button"
        aria-pressed={angle===value} onClick={()=>setAngle(value)}>{label}</button>)}
      <button className="game-toolbar-button" aria-pressed={reference}
        onClick={()=>setAngle('referencia')}>Referência</button>
    </div>
  </div>;
}
