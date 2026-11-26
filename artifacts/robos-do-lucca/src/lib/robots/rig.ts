import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchRigidPieces } from '../static-meshes';

export const metal = (color:number) => new THREE.MeshStandardMaterial({color,roughness:0.43,metalness:0.22});
export const glow = (color:number) => new THREE.MeshBasicMaterial({color,toneMapped:false});
export function makeRig({shoulderWidth=0.55,hipWidth=0.25}={}) {
  const root=new THREE.Group(), groups:THREE.Group[]=[];
  const sphere=new THREE.SphereGeometry(1,14,10);
  function pivot(parent:THREE.Group,x:number,y:number,z=0){
    const joint=new THREE.Group();
    joint.position.set(x,y,z);parent.add(joint);groups.push(joint);
    return joint;
  }
  function mesh(parent:THREE.Group,geometry:THREE.BufferGeometry,material:THREE.Material,x=0,y=0,z=0) {
    const part=new THREE.Mesh(geometry,material);
    part.castShadow=!material.transparent&&!(material instanceof THREE.MeshBasicMaterial);
    part.position.set(x,y,z);parent.add(part);return part;
  }
  function plate(parent:THREE.Group,mat:THREE.Material,w:number,h:number,d:number,x=0,y=0,z=0){
    return mesh(parent,new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*0.30),mat,x,y,z);
  }
  function orb(parent:THREE.Group,mat:THREE.Material,w:number,h:number,d:number,x=0,y=0,z=0){
    const part=mesh(parent,sphere,mat,x,y,z);part.scale.set(w,h,d);return part;
  }
  function axle(parent:THREE.Group,mat:THREE.Material,r1:number,r2:number,h:number,x=0,y=0,z=0,n=12){
    return mesh(parent,new THREE.CylinderGeometry(r1,r2,h,n),mat,x,y,z);
  }
  const body=pivot(root,0,0);
  const head=pivot(body,0,2.23);
  const limbs=[-1,1].map(side=>{
    const shoulder=pivot(body,side*shoulderWidth,1.93);
    const elbow=pivot(shoulder,0,-0.41);
    const hip=pivot(body,side*hipWidth,1.0);
    const knee=pivot(hip,0,-0.47);
    return {side,shoulder,elbow,hip,knee};
  });
  let stride=0, gait=0;
  function finish(){
    for(const joint of groups){
      batchRigidPieces(joint,joint.children.filter((node):node is THREE.Mesh=>node instanceof THREE.Mesh));
    }
  }
  return {root,body,head,limbs,pivot,mesh,plate,orb,axle,finish,
    animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,special:number){
      const blend=1-Math.exp(-dt*14);
      const approach=(a:number,b:number)=>THREE.MathUtils.lerp(a,b,blend);
      gait=approach(gait,grounded?speed:0);
      stride+=dt*(5+speed*8)*gait;
      body.position.y=approach(body.position.y,Math.abs(Math.sin(stride))*gait*0.064-landing*0.12);
      body.rotation.x=approach(body.rotation.x,gait*0.112+landing*0.25);
      head.rotation.z=Math.sin(time*2)*0.020;
      head.rotation.x=approach(head.rotation.x,-body.rotation.x*.48);
      for(const {side,shoulder,elbow,hip,knee} of limbs){
        const step=Math.sin(stride)*gait*side;
        const strike=Math.sign(punch)===side?Math.abs(punch):0;
        shoulder.rotation.x=approach(shoulder.rotation.x,-step*.59-strike*1.55-special*.65-(grounded?0:.22));
        shoulder.rotation.z=approach(shoulder.rotation.z,side*(.16+special*.24));
        elbow.rotation.x=approach(elbow.rotation.x,-.17-strike*.32-Math.abs(step)*.36-special*.55);
        hip.rotation.x=approach(hip.rotation.x,grounded?step*.68-landing*.27:-.52+side*.13);
        knee.rotation.x=approach(knee.rotation.x,grounded?Math.max(0,-step)*.75+landing*.66:.72);
      }
    }};
}
export type RobotRig = ReturnType<typeof makeRig>;
