import * as THREE from 'three';
import {portalPoint} from './exploration';
import {buildRegionalGuide,guideNames} from './regional-guide';

import { bossAvailable, lairs, type BossProgress } from '../data/regional-lairs';

export const regionalGuides=lairs.map((site,id)=>{
  const point=portalPoint(site.region);
  const line = id===0
    ? 'Obrigado por acender os faróis! Siga os cristais laranja até o Dragão Mecânico.'
    : id===2
      ? 'Obrigado por acender os cristais! Siga a luz rosa até o Titã de Ferro.'
      : site.hint;
  return {x:point.x-5,z:point.z+3,line,name:guideNames[id]};
});
export const encounterRadius=15;
export const retreatRadius=27;
export function regionalEncounter(x:number,z:number,progress:BossProgress){
  return lairs.findIndex((site,id)=>bossAvailable(id,progress)&&
    Math.hypot(x-site.x,z-site.z)<encounterRadius);
}

export function regionalRematchAt(x:number,z:number,defeated:readonly number[]) {
  return lairs.findIndex((site,id)=>defeated.includes(id)&&Math.hypot(x-site.x,z-site.z)<10);
}

export function buildLairMarkers(){
  const root=new THREE.Group(), gem=new THREE.OctahedronGeometry(1);
  const base=new THREE.RingGeometry(8.8,9.15,38);
  const markers=lairs.map((site,id)=>{
    const group=new THREE.Group();
    const mat=new THREE.MeshBasicMaterial({color:site.tint,side:THREE.DoubleSide});
    const ring=new THREE.Mesh(base,mat);
    ring.rotation.x=-Math.PI/2;ring.position.set(site.x,0.047,site.z);group.add(ring);
    const sign=new THREE.InstancedMesh(gem,mat,6), transform=new THREE.Matrix4();
    for(let i=0;i<6;i++){
      const t=(i+1)/7;
      const portalX=id===3||id===2?0:300;
      const portalZ=id===3||id===4?-300:id===0?0:300;
      transform.makeScale(0.46,1.35,0.46).setPosition(THREE.MathUtils.lerp(portalX,site.x,t),1.55,THREE.MathUtils.lerp(portalZ,site.z,t));
      sign.setMatrixAt(i,transform);
    }
    group.add(sign);
    const guide=regionalGuides[id];
    const robot=buildRegionalGuide(id,site.tint);
    robot.root.position.set(guide.x,0,guide.z);group.add(robot.root);
    root.add(group);
    return {group,guide,robot,ring,sign};
  });
  return {root,update(x:number,z:number,progress?:BossProgress,time=0){
    markers.forEach(({group,guide,robot,ring,sign},id)=>{
      group.visible=!!progress&&Math.hypot(x-lairs[id].x,z-lairs[id].z)<185;
      if (group.visible && progress) {
        const available=bossAvailable(id,progress);
        ring.visible=available||progress.defeated.includes(id);
        sign.visible=available;
        robot.animate(x-guide.x,z-guide.z,time);
      }
    });
  }};
}
