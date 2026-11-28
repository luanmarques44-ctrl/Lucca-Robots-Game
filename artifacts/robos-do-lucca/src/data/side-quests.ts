import {trailGuides} from './trail-guides-data';

export const sideQuestIds = ['ponte', 'torre'] as const;
export type SideQuestId = (typeof sideQuestIds)[number];
export type SideQuestProgress = Record<SideQuestId, number>;

// 0 is available, 1 and 2 point to the next collectible, and 3 is complete.
export const sideQuests = [
  {id:'ponte', guide:trailGuides[1], title:'Luzes da Ponte', icon:'bolt', color:0x83ffe5, reward:35,
    request:'Oi! Pode pegar as duas luzes turquesa perto da ponte, por favor?',
    complete:'Obrigada! As luzes da ponte estão de volta.',
    points:[{x:2,z:-53},{x:8,z:-61}]},
  {id:'torre', guide:trailGuides[3], title:'Cristais da Trilha', icon:'gem', color:0xd4abff, reward:45,
    request:'Oi! Pode juntar os dois cristais roxos da trilha, por favor?',
    complete:'Obrigada pelos cristais! A trilha já pode brilhar de novo.',
    points:[{x:4,z:-244},{x:2,z:-257}]},
] as const;
