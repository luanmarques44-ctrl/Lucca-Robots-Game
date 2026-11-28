import {trailGuides,wildGuide} from './trail-guides-data';

export const sideQuestIds = ['ponte', 'torre', 'cascata'] as const;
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
  {id:'cascata', guide:wildGuide, title:'Pingos da Mata', icon:'leaf', color:0x8af7ca, reward:55,
    request:'Oi! Pode juntar dois pingos verdes, por favor? Siga a trilha de pedras até a cachoeira.',
    complete:'Obrigada! Você encontrou os pingos e chegou à Cachoeira das Folhas.',
    points:[{x:-295,z:-8.4},{x:-318,z:-6}]},
] as const;
