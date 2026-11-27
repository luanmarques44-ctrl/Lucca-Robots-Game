import {sculptHead,sculptPaint} from './head-sculpts';
import * as THREE from 'three';
import { glow, makeRig, metal } from './rig';

function springGeometry(length:number,radius:number,turns:number){
  const points:THREE.Vector3[]=[];
  for(let i=0;i<=turns*8;i++){
    const t=i/(turns*8), angle=t*Math.PI*2*turns;
    points.push(new THREE.Vector3(Math.cos(angle)*radius,-length*t,Math.sin(angle)*radius));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),turns*8,.035,6,false);
}

export function buildMartelaca(){
  const rig=makeRig({shoulderWidth:.58,hipWidth:.24});
  const {root,body,head,limbs,orb,plate,mesh,axle,pivot}=rig;
  const blue=metal(0x277bb4), gold=metal(0xf0b632), red=metal(0xd94c42), steel=metal(0xb5cbd4), navy=metal(0x283b50);
  const lit=glow(0x7fefed);
  plate(body,blue,1.02,.59,.62,0,1.68);
  plate(body,red,.72,.24,.54,0,1.40,.02);
  plate(body,lit,.26,.18,.055,0,1.72,.32);
  plate(body,blue,.55,.26,.50,0,1.03);
  axle(body,gold,.21,.23,.13,0,1.18);
  plate(body,gold,.61,.48,.24,0,1.66,-.37);
  plate(body,steel,.27,.31,.065,0,1.64,-.50);
  plate(body,lit,.13,.062,.03,0,1.69,-.55);
  for(const side of [-1,1]){
    axle(body,gold,.075,.075,.037,side*.32,1.67,.32).rotation.x=Math.PI/2;
    plate(body,navy,.14,.37,.09,side*.176,1.67,-.51);
    const hose=new THREE.CatmullRomCurve3([
      new THREE.Vector3(side*.235,1.67,-.57),new THREE.Vector3(side*.21,1.44,-.57),
      new THREE.Vector3(side*.11,1.46,-.56),new THREE.Vector3(side*.075,1.54,-.56),
    ]);
    mesh(body,new THREE.TubeGeometry(hose,8,.025,6,false),red);
    plate(body,lit,.055,.082,.025,side*.182,1.78,-.563);
  }
  mesh(head,sculptHead('martelaca'),sculptPaint(gold));
  plate(head,blue,.17,.19,.035,0,.218,-.329).rotation.x=.36;
  for(const y of [.078,.04,.002])plate(head,navy,.148,.013,.015,0,y,-.353);
  plate(head,navy,.67,.49,.061,0,.048,.348);
  plate(head,steel,.59,.42,.051,0,.048,.392);
  plate(head,red,.18,.102,.33,0,.39,.099);
  const mouth=new THREE.TorusGeometry(.079,.014,7,16,Math.PI*.84);
  mesh(head,mouth,navy,0,.003,.423).rotation.z=Math.PI*1.08;
  orb(head,red,.035,.027,.020,0,.034,.426);
  for(const side of [-1,1]){
    orb(head,navy,.087,.112,.017,side*.175,.10,.420);
    orb(head,lit,.060,.083,.018,side*.175,.10,.439);
    orb(head,glow(0xe4fff4),.020,.026,.012,side*.175-.015,.128,.455);
    axle(head,blue,.13,.13,.11,side*.43,.09,0).rotation.z=Math.PI/2;
    const antenna=pivot(head,side*.29,.39,-.028);
    antenna.rotation.z=-side*.37;
    axle(antenna,navy,.022,.024,.18,0,.085);
    orb(antenna,steel,.040,.04,.04,0,.18);
  }
  const upperSpring=springGeometry(.36,.113,5), legSpring=springGeometry(.45,.125,6), shinSpring=springGeometry(.18,.115,3);
  const hammers=limbs.map(({side,shoulder,elbow,hip,knee})=>{
    orb(shoulder,red,.24,.166,.23,0,.017);
    mesh(shoulder,upperSpring,steel,0,-.075);
    plate(elbow,blue,.30,.39,.37,0,-.16);
    plate(elbow,gold,.32,.128,.38,0,-.28,.011);
    plate(elbow,navy,.23,.15,.23,0,-.39,.033);
    for(const x of [-.066,0,.066])plate(elbow,steel,.049,.10,.078,x,-.47,.075);
    mesh(hip,legSpring,steel,0,-.02);
    mesh(knee,shinSpring,steel,0,-.01);
    plate(knee,red,.35,.11,.41,0,-.18);
    plate(knee,blue,.33,.30,.40,0,-.321,.04);
    plate(knee,red,.36,.12,.53,0,-.47,.089);
    const hammer=pivot(elbow,0,-.40,.18);
    hammer.rotation.x=Math.PI*.51;
    axle(hammer,navy,.046,.053,.48,0,.19);
    plate(hammer,side<0?steel:lit,.52,.28,.28,0,.43);
    plate(hammer,side<0?navy:blue,.18,.302,.302,0,.43);
    hammer.visible=false;
    return hammer;
  });
  rig.finish();
  return {root,animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,special:number,_driving:boolean,running:boolean,airMotion:number){
    rig.animate(dt,time,speed,grounded,landing,punch,special);
    const spring=grounded&&running&&speed>.18 ? .038*Math.sin(time*20) : 0;
    body.scale.y=1+spring-landing*.065+airMotion*.083;
    for(const hammer of hammers)hammer.visible=special>.035;
  }};
}
