import * as THREE from 'three';
import {friendsTerminalPoint,type Room} from './coop';
import {robotModels,type RobotFrame} from './robots';
import {finishRobot} from './robots/finish';
import {CHARACTER_DATA} from '../data/characters';
import type {ClassId} from './profile';

export function makeFriendsTerminal(){
  const root=new THREE.Group();
  root.position.set(friendsTerminalPoint.x,0,friendsTerminalPoint.z);
  const armor=new THREE.MeshLambertMaterial({color:0x223d54});
  const screen=new THREE.MeshBasicMaterial({color:0x64eccb});
  const box=new THREE.BoxGeometry(1,1,1);
  const add=(material:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>{
    const mesh=new THREE.Mesh(box,material);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);
    root.add(mesh);
  };
  add(armor,0,.65,0,1.04,1.25,.76);
  add(armor,0,1.48,0,1.35,.87,.35);
  add(screen,0,1.55,.19,1.06,.58,.04);
  add(armor,0,1.34,.22,.54,.06,.02);
  add(armor,0,1.52,.22,.08,.05,.02);
  return root;
}

function disposeRobot(root:THREE.Group){
  const geometries=new Set<THREE.BufferGeometry>(), materials=new Set<THREE.Material>();
  root.traverse(child=>{
    if(!(child instanceof THREE.Mesh))return;
    geometries.add(child.geometry);
    for(const material of Array.isArray(child.material)?child.material:[child.material])materials.add(material);
  });
  for(const geometry of geometries) geometry.dispose();
  for(const material of materials) material.dispose();
}

function makePartner(scene:THREE.Scene){
  const target=new THREE.Vector3();
  let model:ReturnType<typeof robotModels[ClassId]>|undefined;
  let robot:ClassId|null=null,lastStrike=0,punch=0,warp=-1;
  return {update(peer:Room['peers'][number],time:number,dt:number){
    if(!peer?.robot||!peer.online){if(model)model.root.visible=false;return;}
    const {pos}=peer;
    if(!model||peer.robot!==robot){
      if(model){scene.remove(model.root);disposeRobot(model.root);}
      robot=peer.robot;
      model=robotModels[robot]();
      finishRobot(model.root,CHARACTER_DATA[robot].color);
      scene.add(model.root);
      warp=-1;
    }
    const root=model.root;
    root.visible=true;
    if(warp!==peer.warp||root.position.distanceToSquared(target.set(pos.x,pos.y,pos.z))>100){
      root.position.set(pos.x,pos.y,pos.z);warp=peer.warp;
    }else{
      const alpha=1-Math.exp(-dt*16);
      root.position.x+=(pos.x-root.position.x)*alpha;
      root.position.y+=(pos.y-root.position.y)*alpha;
      root.position.z+=(pos.z-root.position.z)*alpha;
    }
    root.rotation.y=pos.yaw;
    if(lastStrike!==peer.strike){lastStrike=peer.strike;punch=.22;}
    punch=Math.max(0,punch-dt);
    const frame:RobotFrame={time,dt,speed:pos.moving?.72:0,grounded:pos.y<.5,landing:0,
      punch:(lastStrike%2?-1:1)*punch/.22,special:0,shieldSeconds:0,thrust:false,rising:false,gliding:false,
      driving:false,running:pos.moving,shieldImpact:0,airMotion:0};
    model.animate(frame);
  },dispose(){
    if(model){scene.remove(model.root);disposeRobot(model.root);}
  }};
}

export function makePartners(scene:THREE.Scene) {
  const partners=new Map<number,ReturnType<typeof makePartner>>();
  return {update(peers:Room['peers'],time:number,dt:number){
    for(const [slot,partner] of partners){
      if(peers.some(peer=>peer.slot===slot))continue;
      partner.dispose();partners.delete(slot);
    }
    for(const peer of peers){
      let partner=partners.get(peer.slot);
      if(!partner){partner=makePartner(scene);partners.set(peer.slot,partner);}
      partner.update(peer,time,dt);
    }
  }};
}
