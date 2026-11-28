import * as THREE from 'three';
import {lairMissions,type BeaconId} from '../data/lair-missions';

export function buildLairBeacons(floor:(x:number,z:number)=>number) {
  const root=new THREE.Group();
  const stone=new THREE.MeshLambertMaterial({color:0x345062});
  const base=new THREE.CylinderGeometry(.94,1.08,.14,12);
  const gem=new THREE.OctahedronGeometry(.47,0);
  const halo=new THREE.TorusGeometry(.78,.036,5,24);
  const completed=new THREE.MeshBasicMaterial({color:0x82ffe2});
  const beacons=lairMissions.flatMap(mission=>{
    const active=new THREE.MeshBasicMaterial({color:mission.color});
    return mission.beacons.map(beacon=>{
      const group=new THREE.Group();
      group.position.set(beacon.x,floor(beacon.x,beacon.z),beacon.z);
      const pad=new THREE.Mesh(base,stone);
      pad.position.y=.075;
      const crystal=new THREE.Mesh(gem,active);
      crystal.scale.y=1.55;
      const ring=new THREE.Mesh(halo,active);
      ring.rotation.x=-Math.PI/2;
      ring.position.y=.17;
      group.add(pad,crystal,ring);
      root.add(group);
      return {beacon,group,crystal,ring,active};
    });
  });
  return {root,update(x:number,z:number,lit:readonly BeaconId[],exploring:boolean,time:number) {
    for (const {beacon,group,crystal,ring,active} of beacons) {
      group.visible=exploring&&Math.hypot(x-beacon.x,z-beacon.z)<95;
      if (!group.visible) continue;
      const done=lit.includes(beacon.id);
      crystal.material=ring.material=done?completed:active;
      crystal.position.y=1.12+.12*Math.sin(time*3);
      crystal.rotation.y=time*1.35;
    }
  }};
}
