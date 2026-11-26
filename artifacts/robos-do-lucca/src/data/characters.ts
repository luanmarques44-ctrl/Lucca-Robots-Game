import {actions} from './robot-actions';
import type { IconName } from '../components/GameIcon';
import imgLancaChamas from '../assets/IMG_4573_1780875254934.webp';
import imgCabecaDura from '../assets/IMG_4574_1780875254934.webp';
import imgEspinhoso from '../assets/IMG_4575_1780875254934.webp';
import imgMartelaca from '../assets/IMG_4576_1780875254934.webp';
import imgOstronauti from '../assets/IMG_4577_1780875254934.webp';
import imgSenhorTempo from '../assets/IMG_4578_1780875254934.webp';
import imgMagico from '../assets/IMG_4579_1780875254934.webp';

export interface CharacterData {
  id: string;
  name: string;
  rarity: 'raro' | 'comum';
  rarityLabel: string;
  role: string;
  power: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  glow: string;
  color: number;
  s1: string;
  s2: string;
  thumbnail: string;
  skills: { name: string; icon: IconName; desc: string }[];
}

export const CHARACTER_DATA: Record<string, CharacterData> = {
  magico: {
    id: 'magico', name: 'Mágico', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Conjurador', power: 'Esferas de Energia',
    description: 'Atira orbes de energia arcana. Mestre das artes místicas e dos portais.',
    primaryColor: '#7722aa', accentColor: '#cc44ff', glow: '#cc44ff', color: 0x7722aa,
    s1: actions.magico.first.icon, s2: actions.magico.second.icon, thumbnail: imgMagico,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.magico.first.name,icon:actions.magico.first.icon,desc:'Esfera de energia lançada para a frente'},
      {name:actions.magico.second.name,icon:actions.magico.second.icon,desc:'Vórtice arcano devastador'},
    ],
  },
  senhorTempo: {
    id: 'senhorTempo', name: 'Senhor do Tempo', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Manipulador', power: 'Manipulação Temporal',
    description: 'Cria vórtices e controla o tempo. Elegante e extremamente poderoso.',
    primaryColor: '#1a3a8a', accentColor: '#44aaff', glow: '#44aaff', color: 0x1a3a8a,
    s1: actions.senhorTempo.first.icon, s2: actions.senhorTempo.second.icon, thumbnail: imgSenhorTempo,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.senhorTempo.first.name,icon:actions.senhorTempo.first.icon,desc:'Retarda os inimigos atingidos'},
      {name:actions.senhorTempo.second.name,icon:actions.senhorTempo.second.icon,desc:'Retarda o chefe e os inimigos próximos'},
    ],
  },
  espinhoso: {
    id: 'espinhoso', name: 'Espinhoso', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Defensor', power: 'Barreira Espinhosa',
    description: 'Cobre-se de espinhos de energia. Defensor implacável com carro blindado.',
    primaryColor: '#228833', accentColor: '#44ff88', glow: '#44ff88', color: 0x228833,
    s1: actions.espinhoso.first.icon, s2: actions.espinhoso.second.icon, thumbnail: imgEspinhoso,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.espinhoso.first.name,icon:actions.espinhoso.first.icon,desc:'Rajada de espinhos para a frente'},
      {name:actions.espinhoso.second.name,icon:actions.espinhoso.second.icon,desc:'Espinhos de energia ao redor'},
    ],
  },
  ostronauti: {
    id: 'ostronauti', name: 'Ostronauti', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Ofensivo', power: 'Propulsor Galáctico',
    description: 'Dash de alta velocidade e impacto. Armadura espacial multicolorida e alegre.',
    primaryColor: '#2255cc', accentColor: '#22ddff', glow: '#22ddff', color: 0x2255cc,
    s1: actions.ostronauti.first.icon, s2: actions.ostronauti.second.icon, thumbnail: imgOstronauti,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.ostronauti.first.name,icon:actions.ostronauti.first.icon,desc:'Dash orbital supersônico'},
      {name:actions.ostronauti.second.name,icon:actions.ostronauti.second.icon,desc:'Bombardeio espacial em área'},
    ],
  },
  martelaca: {
    id: 'martelaca', name: 'Martelaça', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Guerreiro', power: 'Impacto Sísmico',
    description: 'Golpes poderosos e ataques em área. Simpático, com molas e martelos gigantes.',
    primaryColor: '#ddaa22', accentColor: '#ffdd44', glow: '#ffdd44', color: 0xddaa22,
    s1: actions.martelaca.first.icon, s2: actions.martelaca.second.icon, thumbnail: imgMartelaca,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.martelaca.first.name,icon:actions.martelaca.first.icon,desc:'Giro de martelos em área'},
      {name:actions.martelaca.second.name,icon:actions.martelaca.second.icon,desc:'Impacto sísmico total'},
    ],
  },
  lancaChamas: {
    id: 'lancaChamas', name: 'Lança Chamas', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Especialista', power: 'Chuva de Fogo',
    description: 'Ataques de fogo em cone e dano contínuo. Presença agressiva e intimidadora.',
    primaryColor: '#cc2200', accentColor: '#ff6600', glow: '#ff6600', color: 0xcc2200,
    s1: actions.lancaChamas.first.icon, s2: actions.lancaChamas.second.icon, thumbnail: imgLancaChamas,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.lancaChamas.first.name,icon:actions.lancaChamas.first.icon,desc:'Fogo em cone à frente'},
      {name:actions.lancaChamas.second.name,icon:actions.lancaChamas.second.icon,desc:'Chuva de brasas ao redor'},
    ],
  },
  cabecaDura: {
    id: 'cabecaDura', name: 'Cabeça Dura', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Tanque', power: 'Escudo Impenetrável',
    description: 'Aumenta a defesa drasticamente. Robô simpático azul/prata imbatível.',
    primaryColor: '#3355bb', accentColor: '#55aaff', glow: '#55aaff', color: 0x3355bb,
    s1: actions.cabecaDura.first.icon, s2: actions.cabecaDura.second.icon, thumbnail: imgCabecaDura,
    skills: [
      {name:'Soco',icon:'fist',desc:'Ataque corpo a corpo sem recarga'},
      {name:actions.cabecaDura.first.name,icon:actions.cabecaDura.first.icon,desc:'Bloqueia dano por 2,5 segundos'},
      {name:actions.cabecaDura.second.name,icon:actions.cabecaDura.second.icon,desc:'Descarga elétrica do escudo'},
    ],
  },
};

export const MENU_CHAR_ORDER = ['senhorTempo','espinhoso','ostronauti','magico','martelaca','lancaChamas','cabecaDura'] as const;
export const RARE_CHARS = ['senhorTempo','ostronauti','magico'] as const;
export const COMMON_CHARS = ['martelaca','lancaChamas','espinhoso','cabecaDura'] as const;
