import {sculptHead,sculptPaint} from './robots/head-sculpts';
import * as THREE from 'three';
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
  const eyeRim=new THREE.MeshBasicMaterial({color:0x607888});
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
  const crest = new THREE.Shape();
  crest.moveTo(-.092,-.07);
  crest.quadraticCurveTo(0,-.091,.092,-.07);
  crest.lineTo(.12,.151);
  crest.quadraticCurveTo(0,.183,-.12,.151);
  crest.closePath();
  place(head,new THREE.ExtrudeGeometry(crest,{depth:.024,bevelThickness:.014,bevelSize:.014,bevelSegments:2,steps:1}),blue,0,.248,.393).rotation.x=-.64;
  for (const x of [-.058,.058]) orb(head,copper,x,.209,.445,.019,.019,.010);
  const eyes:THREE.Group[]=[];
  for(const side of [-1,1]){
    axle(head,dark,0.20,0.12,side*0.52,0,0).rotation.z=Math.PI/2;
    axle(head,blue,0.162,0.09,side*0.58,0,0).rotation.z=Math.PI/2;
    axle(head,copper,0.111,0.030,side*0.627,0,0).rotation.z=Math.PI/2;
    axle(head,dark,0.025,0.25,side*0.285,0.448,-0.063).rotation.z=side*-0.37;
    orb(head,silver,side*0.33,0.563,-0.063,0.047,0.047,0.047);
    orb(head,eyeRim,side*.184,.014,.427,.122,.120,.030);
    const eye=joint(head,side*.184,.013,.443);
    eyes.push(eye);
    orb(eye,white,0,0,0,.105,.104,.029);
    orb(eye,iris,side*-.013,.005,.025,.060,.071,.020);
    orb(eye,white,side*-.013-.019,.033,.041,.020,.021,.008);
    plate(head,dark,.214,.064,.064,side*.185,.140,.429).rotation.z=side*.30;
  }
  const smile=new THREE.Shape();
  smile.moveTo(-0.14,0);smile.quadraticCurveTo(0,-0.061,0.14,0.007);
  smile.quadraticCurveTo(0.10,-0.127,0,-0.135);smile.quadraticCurveTo(-0.105,-0.123,-0.14,0);
  place(head,new THREE.ShapeGeometry(smile,10),dark,0,-0.141,0.442);
  const teeth=new THREE.Shape();
  teeth.moveTo(-0.113,-0.016);teeth.quadraticCurveTo(0,-0.054,0.113,-0.010);
  teeth.quadraticCurveTo(0.061,-0.080,0,-0.081);teeth.quadraticCurveTo(-0.066,-0.080,-0.113,-0.016);
  place(head,new THREE.ShapeGeometry(teeth,10),white,0,-0.141,0.445);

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

  const shield=joint(body,-.56,1.62,.95);
  shield.rotation.set(-.16,-.25,.13);
  const glass=new THREE.MeshBasicMaterial({color:0x49caff,transparent:true,opacity:.36,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
  const edge=new THREE.MeshBasicMaterial({color:0x8dfbff,side:THREE.DoubleSide,toneMapped:false});
  const inner=new THREE.MeshBasicMaterial({color:0xffbb69,side:THREE.DoubleSide,toneMapped:false});
  const outline=new THREE.Shape();
  outline.moveTo(0,-.89);
  outline.quadraticCurveTo(-.84,-.47,-.68,.59);
  outline.quadraticCurveTo(-.28,.62,0,.84);
  outline.quadraticCurveTo(.28,.62,.68,.59);
  outline.quadraticCurveTo(.84,-.47,0,-.89);
  const shieldShape = new THREE.ShapeGeometry(outline,12);
  place(shield,shieldShape,glass,0,0,0);
  const border=new THREE.CatmullRomCurve3(outline.getPoints(10).slice(0,-1).map(p=>new THREE.Vector3(p.x,p.y,.015)),true);
  place(shield,new THREE.TubeGeometry(border,52,.028,5,true),edge,0,0,0);
  const emblem=place(shield,new THREE.TorusGeometry(.27,.024,5,6),inner,0,.035,.035);
  place(shield,new THREE.CircleGeometry(.080,6),edge,0,.035,.055);

  // A transparent field and a ground ring show the protection from the rear camera as well.
  const aura=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),glass);
  aura.position.y=1.45;
  aura.scale.set(1.12,1.52,1.06);
  const auraPaint=glass.clone();
  aura.material=auraPaint;
  const auraRing=new THREE.Mesh(new THREE.TorusGeometry(1.04,.026,5,36),edge);
  auraRing.rotation.x=-Math.PI/2;
  auraRing.position.y=.16;
  const field=new THREE.Group();
  field.add(aura,auraRing);
  root.add(field);
  shield.visible=field.visible=false;

  let gait=0, stride=0, sprint=0, guardAmount=0;
  return {root,animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,
    punch:number,shieldSeconds:number,running:boolean,shieldImpact:number){
    const blend=1-Math.exp(-dt*14);
    const approach=(from:number,to:number)=>THREE.MathUtils.lerp(from,to,blend);
    const guarding=shieldSeconds>0;
    gait=approach(gait,grounded?Math.min(1,speed/.64):0);
    sprint=approach(sprint,running&&grounded&&speed>.18?1:0);
    guardAmount=approach(guardAmount,guarding?1:0);
    stride+=dt*(8+sprint*4)*gait;
    const wave=Math.sin(stride), runStride=.35+sprint*.31;
    const press=Math.abs(Math.cos(stride));
    body.position.y=approach(body.position.y,press*gait*(.040+.07*sprint)-landing*.15);
    body.rotation.x=approach(body.rotation.x,gait*(.055+sprint*.18)+landing*.20);
    body.rotation.y=approach(body.rotation.y,wave*gait*(.055+.065*sprint));
    body.rotation.z=approach(body.rotation.z,wave*gait*(.019+.025*sprint));
    head.rotation.y=approach(head.rotation.y,-body.rotation.y*.72);
    head.rotation.z=Math.sin(time*2)*.017-body.rotation.z*.62;
    head.rotation.x=approach(head.rotation.x,-body.rotation.x*.79);
    const blink=Math.max(.085,Math.min(1,Math.abs(time%3.7-.34)*13));
    for (const eye of eyes) eye.scale.y=blink;
    shield.visible=field.visible=guardAmount>.025;
    shield.scale.setScalar(.55+.50*guardAmount+.048*Math.sin(time*8)+shieldImpact*.10);
    emblem.rotation.z=time*.53;
    glass.opacity=guardAmount*(.25+shieldImpact*.29);
    auraPaint.opacity=guardAmount*(.062+shieldImpact*.30);
    auraRing.scale.setScalar(.84+guardAmount*.16+shieldImpact*.20);
    for(const {side,shoulder,elbow,hip,knee} of limbs){
      const step=wave*gait*side;
      const reach=Math.sign(punch)===side?Math.abs(punch):0;
      const brace=guarding&&side===-1;
      shoulder.rotation.x=approach(shoulder.rotation.x,brace?-.86:step*(.33+sprint*.39)-reach*1.48+(grounded?0:-.24));
      shoulder.rotation.z=approach(shoulder.rotation.z,side*(brace?.34:.15+sprint*.065));
      elbow.rotation.x=approach(elbow.rotation.x,brace?-.84:-.16-Math.abs(step)*.31-sprint*.55-reach*.29);
      hip.rotation.x=approach(hip.rotation.x,grounded?step*runStride-landing*.31:-.52+side*.12);
      knee.rotation.x=approach(knee.rotation.x,grounded?Math.max(0,step)*(.66+sprint*.45)+landing*.74:.78);
    }
  }};
}
