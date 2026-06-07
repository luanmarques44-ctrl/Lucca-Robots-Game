import imgLancaChamas from '@assets/IMG_4573_1780875254934.png';
import imgCabecaDura from '@assets/IMG_4574_1780875254934.png';
import imgEspinhoso from '@assets/IMG_4575_1780875254934.png';
import imgMartelaca from '@assets/IMG_4576_1780875254934.png';
import imgOstronauti from '@assets/IMG_4577_1780875254934.png';
import imgSenhorTempo from '@assets/IMG_4578_1780875254934.png';
import imgMagico from '@assets/IMG_4579_1780875254934.png';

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
  skills: { name: string; emoji: string; desc: string }[];
}

export const CHARACTER_DATA: Record<string, CharacterData> = {
  magico: {
    id: 'magico', name: 'Mágico', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Conjurador', power: 'Esferas de Energia',
    description: 'Atira orbes de energia arcana. Mestre das artes místicas e dos portais.',
    primaryColor: '#7722aa', accentColor: '#cc44ff', glow: '#cc44ff', color: 0x7722aa,
    s1: '💫', s2: '🌫️', thumbnail: imgMagico,
    skills: [
      {name:'Ataque Básico',emoji:'💫',desc:'Orbe de energia arcana'},
      {name:'Habilidade',emoji:'🌫️',desc:'Chuva de esferas mágicas'},
      {name:'Ultimate',emoji:'🌀',desc:'Vórtice arcano devastador'},
    ],
  },
  senhorTempo: {
    id: 'senhorTempo', name: 'Senhor do Tempo', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Manipulador', power: 'Manipulação Temporal',
    description: 'Cria vórtices e controla o tempo. Elegante e extremamente poderoso.',
    primaryColor: '#1a3a8a', accentColor: '#44aaff', glow: '#44aaff', color: 0x1a3a8a,
    s1: '🕐', s2: '⏸️', thumbnail: imgSenhorTempo,
    skills: [
      {name:'Ataque Básico',emoji:'🕐',desc:'Relógio temporal explosivo'},
      {name:'Habilidade',emoji:'⏸️',desc:'Congela inimigos no tempo'},
      {name:'Ultimate',emoji:'🌀',desc:'Reinicia o tempo na batalha'},
    ],
  },
  espinhoso: {
    id: 'espinhoso', name: 'Espinhoso', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Defensor', power: 'Barreira Espinhosa',
    description: 'Cobre-se de espinhos de energia. Defensor implacável com carro blindado.',
    primaryColor: '#228833', accentColor: '#44ff88', glow: '#44ff88', color: 0x228833,
    s1: '⚡', s2: '💥', thumbnail: imgEspinhoso,
    skills: [
      {name:'Ataque Básico',emoji:'⚡',desc:'Choque de espinhos energéticos'},
      {name:'Habilidade',emoji:'💥',desc:'Barreira de espinhos ao redor'},
      {name:'Ultimate',emoji:'🛡️',desc:'Modo fortaleza total'},
    ],
  },
  ostronauti: {
    id: 'ostronauti', name: 'Ostronauti', rarity: 'raro', rarityLabel: 'RARO',
    role: 'Ofensivo', power: 'Propulsor Galáctico',
    description: 'Dash de alta velocidade e impacto. Armadura espacial multicolorida e alegre.',
    primaryColor: '#2255cc', accentColor: '#22ddff', glow: '#22ddff', color: 0x2255cc,
    s1: '💪', s2: '🌍', thumbnail: imgOstronauti,
    skills: [
      {name:'Ataque Básico',emoji:'💪',desc:'Soco de propulsão galáctica'},
      {name:'Habilidade',emoji:'🌍',desc:'Dash orbital supersônico'},
      {name:'Ultimate',emoji:'🚀',desc:'Bombardeio espacial em área'},
    ],
  },
  martelaca: {
    id: 'martelaca', name: 'Martelaça', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Guerreiro', power: 'Impacto Sísmico',
    description: 'Golpes poderosos e ataques em área. Simpático, com molas e martelos gigantes.',
    primaryColor: '#ddaa22', accentColor: '#ffdd44', glow: '#ffdd44', color: 0xddaa22,
    s1: '🔨', s2: '⚙️', thumbnail: imgMartelaca,
    skills: [
      {name:'Ataque Básico',emoji:'🔨',desc:'Martelada sísmica poderosa'},
      {name:'Habilidade',emoji:'⚙️',desc:'Giro de martelos em área'},
      {name:'Ultimate',emoji:'💥',desc:'Impacto sísmico total'},
    ],
  },
  lancaChamas: {
    id: 'lancaChamas', name: 'Lança Chamas', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Especialista', power: 'Chuva de Fogo',
    description: 'Ataques de fogo em cone e dano contínuo. Presença agressiva e intimidadora.',
    primaryColor: '#cc2200', accentColor: '#ff6600', glow: '#ff6600', color: 0xcc2200,
    s1: '🔥', s2: '🌋', thumbnail: imgLancaChamas,
    skills: [
      {name:'Ataque Básico',emoji:'🔥',desc:'Jato de chamas em cone'},
      {name:'Habilidade',emoji:'🌋',desc:'Chuva de magma em área'},
      {name:'Ultimate',emoji:'☄️',desc:'Inferno absoluto em AoE'},
    ],
  },
  cabecaDura: {
    id: 'cabecaDura', name: 'Cabeça Dura', rarity: 'comum', rarityLabel: 'COMUM',
    role: 'Tanque', power: 'Escudo Impenetrável',
    description: 'Aumenta a defesa drasticamente. Robô simpático azul/prata imbatível.',
    primaryColor: '#3355bb', accentColor: '#55aaff', glow: '#55aaff', color: 0x3355bb,
    s1: '🗿', s2: '🛡️', thumbnail: imgCabecaDura,
    skills: [
      {name:'Ataque Básico',emoji:'🗿',desc:'Cabeçada de aço reforçado'},
      {name:'Habilidade',emoji:'🛡️',desc:'Escudo impenetrável ativo'},
      {name:'Ultimate',emoji:'⚡',desc:'Descarga elétrica do escudo'},
    ],
  },
};

export const MENU_CHAR_ORDER = ['senhorTempo','espinhoso','ostronauti','magico','martelaca','lancaChamas','cabecaDura'] as const;
export const RARE_CHARS = ['espinhoso','senhorTempo','ostronauti','magico'] as const;
export const COMMON_CHARS = ['martelaca','lancaChamas','cabecaDura'] as const;
