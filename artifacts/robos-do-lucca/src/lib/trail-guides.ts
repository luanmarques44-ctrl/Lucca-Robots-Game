import * as THREE from 'three';
import type {IconName} from '../components/GameIcon';
import {buildRegionalGuide} from './regional-guide';

export const trailGuides = [
  {name:'Nilo',icon:'speech',x:6.7,z:9.4,tint:0x76dbba,style:1,intro:true,
    line:'Olá! Pode falar com a Lumi, por favor? Ela está perto do farol. Siga as luzes no chão.'},
  {name:'Lia',icon:'clock',x:-1.5,z:-46,tint:0xf3bd72,style:2,intro:false,
    line:'Oi! Obrigada por acender o farol. Pode seguir as setas douradas, por favor? Tem uma patrulha do outro lado.'},
  {name:'Bento',icon:'up',x:17,z:-108,tint:0x81caff,style:4,intro:false,
    line:'Olá! Esta é a rampa da Torre. Experimente pular e tocar de novo no ar, por favor. Dá para ver a estrada lá de cima!'},
  {name:'Dora',icon:'speech',x:-4,z:-235,tint:0xd3a4ff,style:3,intro:false,
    line:'Oi! Você está chegando. Pode procurar o Tico depois do portal, por favor? Ele cuida do relógio da Torre.'},
  {name:'Pipa',icon:'rocket',x:309,z:309,tint:0xa5e9ea,style:1,intro:false,
    line:'Bem-vindo ao Porto! Pode pousar depois de cada anel, por favor? Assim seu impulso fica pronto para o próximo.'},
  {name:'Zeca',icon:'gem',x:-291,z:-286,tint:0xabdf94,style:0,intro:false,
    line:'Olá! Pode olhar os cristais do Noroeste, por favor? Alguns brilham mais quando você chega perto.'},
] satisfies readonly {name:string;icon:IconName;x:number;z:number;tint:number;style:number;intro:boolean;line:string}[];

export function buildTrailGuides(floor:(x:number,z:number)=>number) {
  const root=new THREE.Group();
  const signal=new THREE.OctahedronGeometry(.14);
  const glow=new THREE.MeshBasicMaterial({color:0xa0fff0,toneMapped:false});
  const residents=trailGuides.map(({x,z,tint,style,intro})=>{
    const model=buildRegionalGuide(style,tint);
    model.root.position.set(x,floor(x,z),z);
    model.root.rotation.y=Math.PI*.6;
    const cue=new THREE.Mesh(signal,glow);
    model.root.add(cue);
    root.add(model.root);
    return {model,cue,x,z,intro};
  });
  return {root,update(x:number,y:number,z:number,exploring:boolean,time:number) {
    let nearest=-1, best=2.7;
    residents.forEach(({model,cue,x:gx,z:gz,intro},i)=>{
      const distance=Math.hypot(x-gx,z-gz);
      model.root.visible=(intro||exploring)&&distance<38;
      if (!model.root.visible) return;
      cue.position.y=2.55+Math.sin(time*3+i)*.14;
      cue.rotation.y=time*1.6;
      model.animate(x-gx,z-gz,time);
      if (distance<best && Math.abs(y-model.root.position.y)<1.35) {nearest=i;best=distance;}
    });
    return nearest;
  }};
}
