import * as THREE from 'three';
import {buildRegionalGuide} from './regional-guide';

import {trailGuides} from '../data/trail-guides-data';
export {trailGuides} from '../data/trail-guides-data';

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
