import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchRigidPieces } from './static-meshes';

export const guideNames=['Brasa','Cosmo','Pingo','Pêndulo','Facho'] as const;

export function buildRegionalGuide(id:number,tint:number) {
  const root=new THREE.Group(), body=new THREE.Group(), head=new THREE.Group();
  root.add(body);body.add(head);
  const paint=new THREE.MeshStandardMaterial({color:tint,roughness:0.43,metalness:0.19});
  const cream=paint.clone();cream.color.setHex(0xe5dbb5);
  const dark=paint.clone();dark.color.setHex(0x2f4659);
  const light=new THREE.MeshBasicMaterial({color:0xc9ffed});
  const accent=new THREE.MeshBasicMaterial({color:tint});
  function place(group:THREE.Group,geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number){
    const piece=new THREE.Mesh(geo,mat);
    piece.position.set(x,y,z);group.add(piece);
    return piece;
  }
  function panel(group:THREE.Group,mat:THREE.Material,w:number,h:number,d:number,x:number,y:number,z:number){
    return place(group,new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*0.23),mat,x,y,z);
  }
  const height=[1.49,1.60,1.31,1.67,1.50][id];
  const width=[1.08,0.93,0.96,0.80,1.15][id];
  head.position.set(0,height,0);
  panel(body,paint,width*0.84,0.74,0.57,0,0.72,0);
  panel(body,dark,0.46,0.26,0.08,0,0.75,0.30);
  panel(body,accent,0.25,0.06,0.04,0,0.77,0.36);
  panel(head,cream,width,0.67,0.71,0,0,0);
  panel(head,dark,width*0.85,0.33,0.07,0,-0.03,0.358);
  for(const side of [-1,1]){
    const eye=panel(head,light,0.14,0.15,0.045,side*0.17,-0.015,0.402);
    eye.rotation.z=side*(id===0?-0.12:0.06);
    panel(body,dark,0.30,0.22,0.47,side*0.25,0.14,0.08);
    const arm=panel(body,paint,0.24,0.51,0.29,side*(width*0.46+0.08),0.77,0);
    arm.rotation.z=side*0.17;
  }
  if(id===0){
    for(const side of [-1,1])panel(head,paint,0.27,0.34,0.57,side*0.37,0.29,-0.04).rotation.z=side*0.25;
  }else if(id===1){
    place(head,new THREE.CylinderGeometry(0.046,0.046,0.44,8),dark,0,0.48,0);
    place(head,new THREE.SphereGeometry(0.116,10,8),accent,0,0.75,0);
  }else if(id===2){
    for(const side of [-1,1])place(head,new THREE.ConeGeometry(0.15,0.52,5),paint,side*0.34,0.45,-0.03).rotation.z=side*0.31;
  }else if(id===3){
    place(head,new THREE.CylinderGeometry(0.29,0.29,0.092,18),paint,0,0.3,0.25).rotation.x=Math.PI/2;
    panel(head,light,0.04,0.18,0.032,0.025,0.33,0.315).rotation.z=-0.4;
  }else{
    place(head,new THREE.ConeGeometry(0.50,0.52,6),paint,0,0.51,0);
    panel(head,accent,0.17,0.1,0.12,0,0.65,0.16);
  }
  for(const group of [head,body])batchRigidPieces(group,group.children.filter((child):child is THREE.Mesh=>child instanceof THREE.Mesh));
  return {root,animate(dx:number,dz:number,time:number){
    if(dx*dx+dz*dz<64)root.rotation.y=Math.atan2(dx,dz);
    head.rotation.z=Math.sin(time*2+id)*0.055;
    head.position.y=height+Math.sin(time*3+id)*0.025;
  }};
}
