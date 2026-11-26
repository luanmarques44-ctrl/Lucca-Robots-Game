import type { IconName } from '../components/GameIcon';
export interface BossData {
  id: string;
  name: string;
  subtitle: string;
  accentHex: string;
  hp: number;
  description: string;
  weakness: string;
  phase2Label: string;
  icon: IconName;
}

export const BOSS_LIST: BossData[] = [
  {
    id: 'dragao',
    name: 'Dragão Mecânico',
    subtitle: 'Fogo e Gelo!',
    accentHex: '#ff5522',
    hp: 820,
    description: 'Controla chamas e gelo simultaneamente. Fase 2: velocidade e dano dobrados.',
    weakness: 'Ataques temporais e elétricos.',
    phase2Label: 'Fúria Glacial',
    icon: 'dragon',
  },
  {
    id: 'raios',
    name: 'Rei dos Raios',
    subtitle: 'Tormenta Elétrica!',
    accentHex: '#44ddff',
    hp: 1050,
    description: 'Invoca tempestades elétricas e raios em cadeia. Teleporta rapidamente.',
    weakness: 'Ataques de terra e espinhos.',
    phase2Label: 'Sobrecarga Total',
    icon: 'bolt',
  },
  {
    id: 'tita',
    name: 'Titã de Ferro',
    subtitle: 'Fortaleza Móvel!',
    accentHex: '#ffaa22',
    hp: 1350,
    description: 'Blindagem quase impenetrável. Usa canhões de alta potência em área.',
    weakness: 'Chamas e ataques mágicos.',
    phase2Label: 'Modo Assalto',
    icon: 'robot',
  },
  {
    id: 'tempo',
    name: 'Devorador do Tempo',
    subtitle: 'Conexão Temporal!',
    accentHex: '#aa66ff',
    hp: 1650,
    description: 'Manipula o tempo para roubar turnos e congelar heróis. Fase 2: clona ataques.',
    weakness: 'Ataques físicos e fogo.',
    phase2Label: 'Loop Infinito',
    icon: 'swirl',
  },
  {
    id: 'final',
    name: 'Boss Final',
    subtitle: 'O Desafio Final!',
    accentHex: '#44ffcc',
    hp: 2100,
    description: 'O inimigo supremo. Combina todos os poderes dos chefões anteriores.',
    weakness: 'Trabalho em equipe e coragem!',
    phase2Label: 'Forma Final',
    icon: 'skull',
  },
];
