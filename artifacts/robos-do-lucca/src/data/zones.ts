import type { IconName } from '../components/GameIcon';
export interface ZoneData {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  color: string;
  accentColor: string;
  icon: IconName;
  lvl: number;
  fog: number;
  amb: number;
  tint: string;
  bounds: {x1:number;x2:number;z1:number;z2:number};
}

export const ZONE_LIST: ZoneData[] = [
  {
    id: 'centro', name: 'Cidade Central', subtitle: 'Hub principal da aventura',
    description: 'O coração da cidade biofílica. Torres verdes, passarelas e drones.',
    color: '#22ff88', accentColor: '#44ffaa', icon: 'city', lvl: 1,
    fog: 0xbfeef5, amb: 0xeaf6ff, tint: '#0e3a18',
    bounds: {x1:-18,x2:18,z1:-18,z2:18},
  },
  {
    id: 'tempo', name: 'Torre do Tempo', subtitle: 'Domínio do Senhor do Tempo',
    description: 'Relógios gigantes, portais temporais e névoa ciano misteriosa.',
    color: '#5588ff', accentColor: '#44aaff', icon: 'clock', lvl: 2,
    fog: 0x9aa8d8, amb: 0xd2dcff, tint: '#15183a',
    bounds: {x1:-70,x2:-18,z1:-70,z2:18},
  },
  {
    id: 'vulcao', name: 'Distrito Vulcânico', subtitle: 'Território do Lança Chamas',
    description: 'Lava, fumaça e robôs de fogo dominam esta zona perigosa.',
    color: '#ff5522', accentColor: '#ff8844', icon: 'mountain', lvl: 3,
    fog: 0xe0a060, amb: 0xffd9a0, tint: '#3a1408',
    bounds: {x1:-18,x2:70,z1:18,z2:70},
  },
  {
    id: 'espaco', name: 'Porto Espacial', subtitle: 'Base do Ostronauti',
    description: 'Foguetes, cristais e portais galácticos. Gravidade reduzida.',
    color: '#33ccff', accentColor: '#22ddff', icon: 'rocket', lvl: 2,
    fog: 0x90b8d0, amb: 0xcfe6ff, tint: '#0a2438',
    bounds: {x1:18,x2:70,z1:-70,z2:-18},
  },
  {
    id: 'espinhos', name: 'Vale dos Espinhos', subtitle: 'Domínio do Espinhoso',
    description: 'Vegetação espinhosa e energia verde pulsante por toda parte.',
    color: '#88dd33', accentColor: '#66ee44', icon: 'leaf', lvl: 2,
    fog: 0xa8c870, amb: 0xddf0b0, tint: '#13320a',
    bounds: {x1:-70,x2:-18,z1:18,z2:70},
  },
  {
    id: 'arcano', name: 'Portal Arcano', subtitle: 'Santuário do Mágico',
    description: 'Energia mágica roxa permeia o ar. Portais para outras dimensões.',
    color: '#cc44ff', accentColor: '#aa33ee', icon: 'sparkles', lvl: 3,
    fog: 0x9966cc, amb: 0xd9b3ff, tint: '#1a0a2a',
    bounds: {x1:-70,x2:-18,z1:-70,z2:-18},
  },
  {
    id: 'arena', name: 'Arena Principal', subtitle: 'Palco dos Chefões',
    description: 'A grande arena onde os chefões aguardam os desafiantes corajosos.',
    color: '#ffcc33', accentColor: '#ffaa00', icon: 'swords', lvl: 5,
    fog: 0xd0a000, amb: 0xffd966, tint: '#2a1a00',
    bounds: {x1:-10,x2:10,z1:-10,z2:10},
  },
];
