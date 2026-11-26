import {sculptHead,sculptPaint} from './robots/head-sculpts';
import * as THREE from 'three';
import {maskSurface} from './robots/face';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchRigidPieces } from './static-meshes';

export const hardheadShield = { duration:2.5, cooldown:5, energy:12 };
export function hardheadDamage(damage:number, shieldSeconds:number) {
  return shieldSeconds>0 ? 0 : damage;
}

export function buildCabecaDura() {
  const root = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({color:0xd5e0e4,roughness:0.39,metalness:0.17});
  const color=(hex:number)=>{const material=silver.clone();material.color.setHex(hex);return material;};
  const blue=color(0x4088bf), navy=color(0x244561), dark=color(0x2d3742), copper=color(0xe79b52);
  const white=new THREE.MeshBasicMaterial({color:0xfff8ea});
  const iris=new THREE.MeshBasicMaterial({color:0x283749});
  const cyan=new THREE.MeshBasicMaterial({color:0x54e7ee});
  const sphere=new THREE.SphereGeometry(1,20,14);
  const groups:THREE.Group[]=[];
  function joint(parent:THREE.Group,x:number,y:number,z=0) {
    const group=new THREE.Group();group.position.set(x,y,z);parent.add(group);groups.push(group);
    return group;
  }
  function place(parent:THREE.Group,geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number) {
    const piece=new THREE.Mesh(geo,mat);
    piece.position.set(x,y,z);piece.castShadow=mat===silver||mat===blue||mat===navy;
    parent.add(piece);return piece;
  }
  function plate(parent:THREE.Group,mat:THREE.Material,w:number,h:number,d:number,x=0,y=0,z=0) {
    return place(parent,new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*0.39),mat,x,y,z);
  }
  function orb(parent:THREE.Group,mat:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number) {
    const piece=place(parent,sphere,mat,x,y,z);piece.scale.set(w,h,d);return piece;
  }
  function axle(parent:THREE.Group,mat:THREE.Material,r:number,len:number,x:number,y:number,z:number) {
    return place(parent,new THREE.CylinderGeometry(r,r,len,12),mat,x,y,z);
  }
  const body=joint(root,0,0);
  plate(body,navy,0.66,0.31,0.47,0,1.01);
  for(const y of [1.23,1.31,1.39])axle(body,dark,0.25,0.055,0,y,0);
  plate(body,silver,0.92,0.57,0.65,0,1.68);
  plate(body,blue,0.30,0.26,0.10,0,1.72,0.341);
  for(const side of [-1,1]){
    plate(body,blue,0.11,0.21,0.085,side*0.30,1.64,0.303).rotation.z=side*-0.61;
    orb(body,copper,side*0.069,1.78,0.401,0.024,0.024,0.013);
    plate(body,silver,0.27,0.57,0.26,side*0.207,1.68,-0.419);
    plate(body,copper,0.21,0.095,0.23,side*0.207,1.97,-0.428);
    plate(body,navy,0.135,0.095,0.035,side*0.207,1.84,-0.56);
    const cable=new THREE.CatmullRomCurve3([
      new THREE.Vector3(side*.218,1.64,-.56),new THREE.Vector3(side*.204,1.43,-.57),
      new THREE.Vector3(side*.112,1.42,-.56),new THREE.Vector3(side*.087,1.52,-.56),
    ]);
    place(body,new THREE.TubeGeometry(cable,8,.025,6,false),copper,0,0,0);
  }
  plate(body,navy,0.19,0.44,0.14,0,1.65,-0.48);
  axle(body,navy,0.22,0.18,0,2.02,0);
  axle(body,cyan,0.231,0.047,0,1.99,0);
  axle(body,cyan,0.20,0.037,0,2.10,0);

  const head=joint(body,0,2.46);
  place(head,sculptHead('cabecaDura'),sculptPaint(silver),0,0,0).castShadow=true;
  plate(head,navy,.156,.103,.051,0,-.20,-.371);
  for (const x of [-.048,0,.048])plate(head,dark,.017,.058,.017,x,-.20,-.401);
  place(head,maskSurface([
    [-.344,.246,.31],[-.278,.360,.374],[-.161,.405,.442],
    [-.043,.430,.461],[.086,.408,.456],[.162,.366,.419],[.222,.287,.389],
  ]),silver,0,0,0);
  const stripe=new THREE.SphereGeometry(1,12,10,Math.PI*0.37,Math.PI*0.26,0,1.12);
  const crest=place(head,stripe,blue,0,0,0);
  crest.scale.set(0.569,0.50,0.472);
  plate(head,blue,0.22,0.21,0.045,0,0.30,0.369).rotation.x=-0.66;
  for(const side of [-1,1]){
    axle(head,dark,0.20,0.12,side*0.52,0,0).rotation.z=Math.PI/2;
    axle(head,blue,0.162,0.09,side*0.58,0,0).rotation.z=Math.PI/2;
    axle(head,copper,0.111,0.030,side*0.627,0,0).rotation.z=Math.PI/2;
    axle(head,dark,0.025,0.25,side*0.285,0.448,-0.063).rotation.z=side*-0.37;
    orb(head,dark,side*0.33,0.563,-0.063,0.047,0.047,0.047);
    orb(head,white,side*0.183,0.015,0.451,0.103,0.113,0.043);
    orb(head,iris,side*0.173,0.024,0.490,0.058,0.077,0.021);
    orb(head,white,side*0.173-0.015,0.059,0.504,0.017,0.02,0.008);
    plate(head,dark,0.200,0.057,0.068,side*0.18,0.131,0.452).rotation.z=side*0.35;
  }
  const smile=new THREE.Shape();
  smile.moveTo(-0.14,0);smile.quadraticCurveTo(0,-0.061,0.14,0.007);
  smile.quadraticCurveTo(0.10,-0.127,0,-0.135);smile.quadraticCurveTo(-0.105,-0.123,-0.14,0);
  place(head,new THREE.ShapeGeometry(smile,10),dark,0,-0.139,0.479);
  const teeth=new THREE.Shape();
  teeth.moveTo(-0.113,-0.016);teeth.quadraticCurveTo(0,-0.054,0.113,-0.010);
  teeth.quadraticCurveTo(0.061,-0.080,0,-0.081);teeth.quadraticCurveTo(-0.066,-0.080,-0.113,-0.016);
  place(head,new THREE.ShapeGeometry(teeth,10),white,0,-0.139,0.482);

  const limbs=[-1,1].map(side=>{
    const shoulder=joint(body,side*0.53,1.85);
    plate(shoulder,copper,0.42,0.27,0.51,0,0.01);
    plate(shoulder,blue,0.43,0.32,0.49,0,0.061);
    plate(shoulder,silver,0.24,0.32,0.28,0,-0.22);
    const elbow=joint(shoulder,0,-0.39);
    orb(elbow,dark,0,0,0,0.134,0.135,0.12);
    plate(elbow,blue,0.33,0.31,0.35,0,-0.18);
    axle(elbow,copper,0.159,0.053,0,-0.31,0);
    plate(elbow,navy,0.24,0.18,0.23,0,-0.41,0.013);
    for(const x of [-0.073,0,0.073])plate(elbow,silver,0.060,0.121,0.13,x,-0.493,0.051);

    const hip=joint(body,side*0.233,0.94);
    plate(hip,silver,0.33,0.44,0.40,0,-0.18);
    const knee=joint(hip,0,-0.43);
    orb(knee,dark,0,0,0,0.135,0.14,0.139);
    plate(knee,copper,0.24,0.22,0.078,0,-0.015,0.149);
    plate(knee,blue,0.35,0.32,0.40,0,-0.22,0.015);
    plate(knee,navy,0.38,0.17,0.54,0,-0.398,0.087);
    plate(knee,silver,0.33,0.13,0.34,0,-0.375,0.206);
    return {side,shoulder,elbow,hip,knee};
  });
  for(const group of groups)batchRigidPieces(group,group.children.filter((child):child is THREE.Mesh=>child instanceof THREE.Mesh));

  const shield=new THREE.Group();
  shield.position.set(-0.72,1.53,0.84);
  body.add(shield);
  const glass=new THREE.MeshBasicMaterial({color:0x57dfff,transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
  const edge=new THREE.MeshBasicMaterial({color:0x7efff4,toneMapped:false});
  const inner=new THREE.MeshBasicMaterial({color:0xf2ab72,toneMapped:false});
  place(shield,new THREE.CircleGeometry(0.73,32),glass,0,0,0);
  place(shield,new THREE.TorusGeometry(0.73,0.035,7,32),edge,0,0,0.012);
  const pattern=place(shield,new THREE.TorusGeometry(0.52,0.020,6,6),inner,0,0,0.026);
  place(shield,new THREE.CircleGeometry(0.12,6),edge,0,0,0.038);
  shield.visible=false;

  let gait=0, stride=0;
  return {root,animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,shieldSeconds:number){
    const blend=1-Math.exp(-dt*14);
    const approach=(from:number,to:number)=>THREE.MathUtils.lerp(from,to,blend);
    const guarding=shieldSeconds>0;
    gait=approach(gait,grounded?speed:0);
    stride+=dt*(5+speed*8)*gait;
    body.position.y=approach(body.position.y,Math.abs(Math.sin(stride))*gait*0.045-landing*0.15);
    body.rotation.x=approach(body.rotation.x,gait*0.11+landing*0.20);
    head.rotation.z=Math.sin(time*2)*0.025;
    head.rotation.x=approach(head.rotation.x,-body.rotation.x*0.48);
    shield.visible=guarding;
    shield.scale.setScalar(0.95+0.045*Math.sin(time*8));
    pattern.rotation.z=time*0.65;
    glass.opacity=0.28+0.07*Math.sin(time*6);
    for(const {side,shoulder,elbow,hip,knee} of limbs){
      const step=Math.sin(stride)*gait*side;
      const reach=Math.sign(punch)===side?Math.abs(punch):0;
      const brace=guarding&&side===-1;
      shoulder.rotation.x=approach(shoulder.rotation.x,brace?-0.81:-step*0.64-reach*1.48+(grounded?0:-0.24));
      shoulder.rotation.z=approach(shoulder.rotation.z,side*(brace?0.43:0.19));
      elbow.rotation.x=approach(elbow.rotation.x,brace?-0.71:-0.16-Math.abs(step)*0.37-reach*0.29);
      hip.rotation.x=approach(hip.rotation.x,grounded?step*0.64-landing*0.31:-0.52+side*0.12);
      knee.rotation.x=approach(knee.rotation.x,grounded?Math.max(0,-step)*0.74+landing*0.74:0.78);
    }
  }};
}
