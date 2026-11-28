import type {IconName} from '../components/GameIcon';

export const wildRegion = 3;
export const wildGuide = {
  id:'iara',name:'Iara',icon:'leaf',x:-286,z:-11,tint:0x88d8a1,style:1,intro:false,
  line:'Oi! A cachoeira fica no fim da trilha de pedras.',
} as const;

export const trailGuides = [
  {id:'nilo',name:'Nilo',icon:'speech',x:6.7,z:9.4,tint:0x76dbba,style:1,intro:true,
    line:'Olá! Pode falar com a Lumi, por favor? Ela está perto do farol. Siga as luzes no chão.'},
  {id:'lia',name:'Lia',icon:'clock',x:-1.5,z:-46,tint:0xf3bd72,style:2,intro:false,
    line:'Oi! Obrigada por acender o farol. Pode seguir as setas douradas, por favor? Tem uma patrulha do outro lado.'},
  {id:'bento',name:'Bento',icon:'up',x:17,z:-108,tint:0x81caff,style:4,intro:false,
    line:'Olá! Esta é a rampa da Torre. Experimente pular e tocar de novo no ar, por favor. Dá para ver a estrada lá de cima!'},
  {id:'dora',name:'Dora',icon:'speech',x:-4,z:-235,tint:0xd3a4ff,style:3,intro:false,
    line:'Oi! Você está chegando. Pode procurar o Tico depois do portal, por favor? Ele cuida do relógio da Torre.'},
  {id:'pipa',name:'Pipa',icon:'rocket',x:309,z:309,tint:0xa5e9ea,style:1,intro:false,
    line:'Bem-vindo ao Porto! Pode pousar depois de cada anel, por favor? Assim seu impulso fica pronto para o próximo.'},
  {id:'zeca',name:'Zeca',icon:'gem',x:-291,z:-286,tint:0xabdf94,style:0,intro:false,
    line:'Olá! Pode olhar os cristais do Noroeste, por favor? Alguns brilham mais quando você chega perto.'},
  wildGuide,
] satisfies readonly {id:string;name:string;icon:IconName;x:number;z:number;tint:number;style:number;intro:boolean;line:string}[];

