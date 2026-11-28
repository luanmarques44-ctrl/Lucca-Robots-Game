import * as THREE from 'three';
import quest from '../data/tower-quest.json';
import {batchRigidPieces} from './static-meshes';

export type TowerStage = 'offer' | 'collect' | 'turnIn' | 'chest' | 'done';
export type TowerProgress = { stage: TowerStage; gears: number[] };
export const initialTowerProgress = (): TowerProgress => ({stage:'offer',gears:[]});

export function collectGear(progress:TowerProgress,index:number): TowerProgress {
  if(progress.stage!=='collect' || progress.gears.includes(index) || !quest.gears[index]) return progress;
  const gears=[...progress.gears,index];
  return {gears,stage:gears.length===quest.gears.length?'turnIn':'collect'};
}

export function actAtTower(progress:TowerProgress, target:'guide'|'chest') {
  if(target==='guide' && (progress.stage==='offer' || progress.stage==='turnIn')) {
    const stage:TowerStage=progress.stage==='offer'?'collect':'chest';
    return {progress:{...progress,stage},coins:0};
  }
  if(target==='chest' && progress.stage==='chest') {
    return {progress:{...progress,stage:'done' as const},coins:quest.reward};
  }
  return {progress,coins:0};
}

export function buildTowerQuest() {
  const root=new THREE.Group();
  const brass=new THREE.MeshStandardMaterial({color:0xfbb745,metalness:0.3,roughness:0.44});
  const shell=new THREE.MeshStandardMaterial({color:0x6c5198,roughness:0.55});
  const eyes=new THREE.MeshBasicMaterial({color:0xb5fcf8});
  const light=new THREE.MeshBasicMaterial({color:0xffd360});
  const box=new THREE.BoxGeometry(1,1,1), sphere=new THREE.SphereGeometry(1,14,9);
  function place(group:THREE.Object3D, geometry:THREE.BufferGeometry, mat:THREE.Material, x:number,y:number,z:number,w:number,h:number,d:number) {
    const mesh=new THREE.Mesh(geometry,mat);
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d); group.add(mesh);
    return mesh;
  }
  const guide=new THREE.Group();
  guide.position.set(quest.guide.x,0,quest.guide.z);root.add(guide);
  place(guide,sphere,shell,0,0.8,0,0.6,0.68,0.43);
  place(guide,sphere,brass,0,1.64,0,0.64,0.52,0.50);
  for(const x of [-0.23,0.23]) {
    place(guide,box,shell,x,0.17,0.1,0.30,0.28,0.52);
    place(guide,sphere,eyes,x,1.68,0.467,0.095,0.12,0.04);
  }
  batchRigidPieces(guide,guide.children.filter((part):part is THREE.Mesh=>part instanceof THREE.Mesh));
  const signal=place(guide,new THREE.OctahedronGeometry(1),light,0,2.48,0,0.2,0.31,0.2);

  const chest=new THREE.Group(), lid=new THREE.Group();
  chest.position.set(quest.chest.x,0,quest.chest.z);root.add(chest);
  place(chest,box,shell,0,0.36,0,1.36,0.72,0.83);
  lid.position.set(0,0.70,-0.41);chest.add(lid);
  place(lid,box,brass,0,0.15,0.41,1.44,0.32,0.86);
  place(chest,box,brass,0,0.53,0.43,0.22,0.27,0.08);
  const shape=new THREE.Shape();
  for(let i=0;i<40;i++){
    const angle=i*Math.PI/20, radius=i%4<2?0.52:0.42;
    const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius;
    if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);
  }
  shape.closePath();
  const hole=new THREE.Path();
  hole.absarc(0,0,0.20,0,Math.PI*2,true);shape.holes.push(hole);
  const teeth=new THREE.ExtrudeGeometry(shape,{depth:0.16,bevelEnabled:false,curveSegments:8});
  const gears=quest.gears.map(({x,z})=>place(root,teeth,brass,x,1.05,z,1.25,1.25,1.25));

  function update(progress:TowerProgress,time:number,visible:boolean) {
    root.visible=visible;
    if(!visible)return;
    signal.visible=progress.stage==='offer'||progress.stage==='turnIn'||progress.stage==='chest';
    signal.rotation.y=time*1.6;
    signal.position.y=2.5+Math.sin(time*4)*0.18;
    chest.visible=progress.stage==='chest'||progress.stage==='done';
    lid.rotation.x=progress.stage==='done'?-1.15:0;
    gears.forEach((mesh,i)=>{
      mesh.visible=progress.stage==='collect'&&!progress.gears.includes(i);
      mesh.rotation.y=time*1.5;
      mesh.position.y=1.08+Math.sin(time*3+i)*0.16;
    });
  }
  return {root,update};
}
