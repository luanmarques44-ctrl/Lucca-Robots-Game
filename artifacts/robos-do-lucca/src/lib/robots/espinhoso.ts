import {sculptHead,sculptPaint} from './head-sculpts';
import * as THREE from 'three';
import {eyeAperture} from './face';
import { glow, makeRig, metal } from './rig';

export function buildEspinhoso(){
  const rig=makeRig({shoulderWidth:.64,hipWidth:.27});
  const {root,body,head,limbs,orb,plate,mesh,axle,pivot}=rig;
  const green=metal(0x5da343), deep=metal(0x2c663c), gold=metal(0xd4ae38), red=metal(0xc44c49);
  const blue=metal(0x487fa5), steel=metal(0x8ba3ad), rubber=metal(0x293438);
  const crystal=metal(0x47bf8d), ice=glow(0x81f3e3), headlights=glow(0xff7581);
  const spikeGeo=new THREE.ConeGeometry(1,1,5);
  function spike(parent:THREE.Group,x:number,y:number,z:number,height:number,tilt:number,slope=0){
    const point=pivot(parent,x,y,z);
    point.rotation.set(slope,0,tilt);
    mesh(point,new THREE.CylinderGeometry(.142,.19,.10,6),gold,0,.04);
    const shaft=mesh(point,spikeGeo,crystal,0,height*.48);
    shaft.scale.set(.16,height,.16);
    const tip=mesh(point,spikeGeo,ice,0,height*.91);
    tip.scale.set(.057,height*.33,.057);
  }
  function nose(parent:THREE.Group,y:number,z:number){
    plate(parent,gold,.98,.24,.19,0,y-.11,z);
    plate(parent,rubber,.43,.33,.062,0,y+.035,z+.105);
    for(let i=-2;i<=2;i++)plate(parent,steel,.040,.28,.04,i*.070,y+.035,z+.145);
    for(const side of [-1,1]){
      plate(parent,deep,.245,.28,.16,side*.354,y+.055,z+.015);
      orb(parent,headlights,.076,.065,.027,side*.354,y+.085,z+.111);
    }
  }
  plate(body,deep,1.12,.58,.68,0,1.71);
  plate(body,green,1.16,.25,.69,0,1.98);
  nose(body,1.71,.35);
  plate(body,gold,.59,.20,.49,0,1.10);
  plate(body,steel,.51,.42,.24,0,1.68,-.40);
  for(const side of [-1,1]){
    plate(body,blue,.08,.27,.06,side*.128,1.66,-.54);
    plate(body,gold,.13,.06,.06,side*.128,1.80,-.54);
    const cable=new THREE.CatmullRomCurve3([
      new THREE.Vector3(side*.20,1.72,-.55),new THREE.Vector3(side*.28,1.40,-.52),
      new THREE.Vector3(side*.16,1.32,-.51),new THREE.Vector3(side*.09,1.51,-.55),
    ]);
    mesh(body,new THREE.TubeGeometry(cable,10,.029,6,false),side<0?red:blue);
    plate(body,green,.23,.54,.11,side*.34,1.67,-.38).rotation.z=side*.22;
    spike(body,side*.48,1.93,-.36,.46,side*-.54,-.37);
  }
  mesh(head,sculptHead('espinhoso'),sculptPaint(green));
  plate(head,deep,.337,.146,.041,0,.023,-.242);
  plate(head,gold,.21,.030,.032,0,.063,-.271);
  plate(head,steel,.70,.231,.058,0,.063,.267);
  plate(head,rubber,.66,.189,.066,0,.063,.303);
  for(const side of [-1,1]){
    const eye=mesh(head,eyeAperture(.216,.075,1),headlights,side*.156,.072,.343);
    eye.rotation.z=side*.25;eye.rotation.y=side*.11;
    plate(head,gold,.19,.052,.15,side*.265,.146,.247).rotation.z=side*.17;
    spike(head,side*.20,.285,-.06,.48,side*-.35);
    spike(head,side*.337,.21,-.122,.43,side*-.66);
  }
  spike(head,0,.295,-.095,.67,.023);
  function wheel(parent:THREE.Group,x:number,y:number,z:number,radius:number){
    const joint=pivot(parent,x,y,z);
    axle(joint,rubber,radius,radius,.30,0,0,0,14).rotation.z=Math.PI/2;
    axle(joint,steel,radius*.59,radius*.59,.322,0,0,0,12).rotation.z=Math.PI/2;
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;
      plate(joint,rubber,.312,.068,.126,0,Math.cos(a)*radius,Math.sin(a)*radius).rotation.x=a;
    }
    return joint;
  }
  for(const {side,shoulder,elbow,hip,knee} of limbs){
    wheel(shoulder,side*.072,0,-.09,.24);
    plate(shoulder,gold,.26,.27,.31,0,-.21);
    orb(elbow,rubber,.133,.132,.13);
    plate(elbow,side<0?green:gold,.35,.36,.39,0,-.20);
    plate(elbow,steel,.20,.17,.24,0,-.42,.04);
    plate(hip,red,.34,.40,.43,0,-.22);
    plate(hip,green,.14,.31,.065,side*.075,-.22,.23);
    orb(knee,blue,.134,.13,.14);
    plate(knee,green,.34,.31,.42,0,-.23);
    plate(knee,gold,.35,.14,.53,0,-.445,.069);
  }
  const car=pivot(root,0,0);
  plate(car,deep,1.29,.49,1.84,0,.58);
  plate(car,green,1.25,.30,1.68,0,.82,-.02);
  plate(car,gold,1.13,.13,.79,0,.94,.54);
  plate(car,green,.90,.39,.79,0,1.03,-.29);
  plate(car,rubber,.74,.20,.075,0,1.075,.115).rotation.x=.37;
  for(const side of [-1,1]){
    plate(car,red,.21,.077,.046,side*.43,.64,-.906);
    plate(car,deep,.062,.31,.55,side*.49,.98,-.39);
    plate(car,headlights,.24,.052,.024,side*.17,1.075,.163).rotation.z=side*.18;
    spike(car,side*.31,1.20,-.32,.51,side*-.36);
  }
  spike(car,0,1.24,-.34,.61,0);
  nose(car,.64,.91);
  const wheels=[-1,1].flatMap(side=>[-.65,.65].map(z=>wheel(car,side*.68,.37,z,.34)));
  car.visible=false;
  rig.finish();

  return {root,animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,special:number,driving:boolean){
    body.visible=!driving;
    car.visible=driving;
    if(driving){
      car.position.y=Math.sin(time*18)*.022;
      for(const wheel of wheels)wheel.rotation.x+=dt*speed*25;
    }else{
      rig.animate(dt,time,speed,grounded,landing,punch,special);
    }
  }};
}
