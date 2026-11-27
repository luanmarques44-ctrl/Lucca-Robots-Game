import type { Group } from 'three';
import type { ClassId } from '../profile';
import { buildCabecaDura } from '../cabeca-dura';
import { buildLancaChamas } from '../lanca-chamas';
import { buildOstronauti } from '../ostronauti';
import { buildConjurador } from './conjuradores';
import { buildEspinhoso } from './espinhoso';
import { buildMartelaca } from './martelaca';

export interface RobotFrame {
  dt:number; time:number; speed:number; grounded:boolean; landing:number;
  punch:number; special:number; shieldSeconds:number; thrust:boolean; rising:boolean;
  gliding:boolean; driving:boolean; running:boolean; shieldImpact:number; airMotion:number;
}

type AnimatedModel = {
  root:Group;
  animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,special:number,driving:boolean,running:boolean,airMotion:number):void;
};
type PlayerModel = {root:Group; animate(frame:RobotFrame):void};
function standard(model:AnimatedModel):PlayerModel {
  return {root:model.root,animate(f){
    model.animate(f.dt,f.time,f.speed,f.grounded,f.landing,f.punch,f.special,f.driving,f.running,f.airMotion);
  }};
}

export const robotModels:Record<ClassId,()=>PlayerModel> = {
  cabecaDura:()=>{
    const model=buildCabecaDura();
    return {root:model.root,animate(f){
      model.animate(f.dt,f.time,f.speed,f.grounded,f.landing,f.punch,f.shieldSeconds,f.running,f.shieldImpact);
    }};
  },
  lancaChamas:()=>standard(buildLancaChamas()),
  ostronauti:()=>{
    const model=buildOstronauti();
    return {root:model.root,animate(f){
      model.animate(f.dt,f.time,f.speed,f.grounded,f.thrust,f.rising,f.landing,f.punch||f.special,f.gliding);
    }};
  },
  senhorTempo:()=>standard(buildConjurador(true)),
  magico:()=>standard(buildConjurador(false)),
  espinhoso:()=>standard(buildEspinhoso()),
  martelaca:()=>standard(buildMartelaca()),
};
