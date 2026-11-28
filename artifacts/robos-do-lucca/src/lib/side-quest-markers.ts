import * as THREE from 'three';
import {sideQuests, type SideQuestProgress} from '../data/side-quests';

export function buildSideQuestMarkers(floor:(x:number,z:number)=>number) {
  const root = new THREE.Group();
  const gem = new THREE.OctahedronGeometry(.37);
  const ring = new THREE.TorusGeometry(.58,.028,5,20);
  const markers = sideQuests.map(quest=>{
    const group = new THREE.Group();
    const glow = new THREE.MeshBasicMaterial({color:quest.color});
    const crystal = new THREE.Mesh(gem,glow);
    const halo = new THREE.Mesh(ring,glow);
    halo.rotation.x = -Math.PI/2;
    halo.position.y = .05;
    group.add(crystal,halo);
    group.visible = false;
    root.add(group);
    return {quest,group,crystal};
  });
  return {root,update(progress:SideQuestProgress,time:number,x:number,z:number) {
    for (const {quest,group,crystal} of markers) {
      const point = quest.points[progress[quest.id]-1];
      group.visible = !!point && Math.hypot(point.x-x,point.z-z)<55;
      if (!point || !group.visible) continue;
      group.position.set(point.x,floor(point.x,point.z),point.z);
      crystal.position.y = .84+.12*Math.sin(time*3);
      crystal.rotation.y = time*1.45;
    }
  }};
}
