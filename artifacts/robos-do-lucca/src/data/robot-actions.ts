import type { ClassId } from '../lib/profile';
import type { IconName } from '../components/GameIcon';

export type PowerShape='orb'|'arc'|'circle'|'spikes'|'clock'|'shock'|'shield'|'vortex'|'meteor'|'spikeRing';
export type Attack={name:string;icon:IconName;color:number;shape:PowerShape;reach:number;strength:number;slow?:number};
const power=(name:string,icon:IconName,color:number,shape:PowerShape,reach:number,strength:number,slow?:number):Attack=>
  ({name,icon,color,shape,reach,strength,slow});

export const actions:Record<ClassId,{run:number;air:number;airName:string;first:Attack;second:Attack}>={
  ostronauti:{run:10,air:5.2,airName:'Mochila a jato',
    first:power('Pulso orbital','orbit',0x58efff,'orb',16,2.4), second:power('Bombardeio espacial','rocket',0x6fb6ff,'meteor',7,1.85)},
  senhorTempo:{run:9.6,air:7.6,airName:'Salto temporal',
    first:power('Pulso temporal','clock',0x62fff0,'clock',8,1.25,2.4), second:power('Parada temporal','pause',0xeecb77,'clock',8,1.7,3.4)},
  magico:{run:10.2,air:8.7,airName:'Impulso arcano',
    first:power('Esfera arcana','sparkles',0xd981ff,'orb',18,2.6), second:power('Vórtice arcano','swirl',0xba6aff,'vortex',8,2.05)},
  martelaca:{run:9.9,air:10.4,airName:'Salto de mola',
    first:power('Giro de martelos','hammer',0xffd072,'shock',5.6,2.45), second:power('Impacto sísmico','impact',0xffc873,'shock',8,2.6)},
  espinhoso:{run:11.8,air:7.6,airName:'Pulo de espinhos',
    first:power('Rajada de espinhos','bolt',0x7affbf,'spikes',11,2.1), second:power('Barreira espinhosa','shield',0x6dffc1,'spikeRing',6.8,2.05)},
  lancaChamas:{run:10.4,air:8.4,airName:'Impulso de brasa',
    first:power('Leque de fogo','flame',0xff8b42,'arc',9,2.45), second:power('Chuva de fogo','comet',0xff6e29,'meteor',7.6,2.3)},
  cabecaDura:{run:9.2,air:7.5,airName:'Salto blindado',
    first:power('Escudo Impenetrável','shield',0x62dfff,'shield',0,0), second:power('Descarga elétrica','bolt',0x61eaff,'shock',7,2.1)},
};

export function inPowerRange(attack:Attack,dx:number,dz:number,forwardX:number,forwardZ:number){
  const distance=Math.hypot(dx,dz);
  if(distance>attack.reach)return false;
  const directed=attack.shape==='orb'||attack.shape==='arc'||(attack.shape==='spikes'&&attack.reach>8);
  return !directed||distance<.05||(dx*forwardX+dz*forwardZ)/distance>=(attack.shape==='arc'?.53:.69);
}
