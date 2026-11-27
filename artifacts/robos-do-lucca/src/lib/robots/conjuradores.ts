import {sculptHead,sculptPaint} from './head-sculpts';
import * as THREE from 'three';
import {eyeAperture,maskSurface} from './face';
import { glow, makeRig, metal } from './rig';

function capeGeometry(){
  const vertices:number[]=[], indices:number[]=[];
  for(let row=0;row<=12;row++){
    const t=row/12;
    for(let column=0;column<=20;column++){
      const u=column/10-1;
      const radius=0.53+t*0.36;
      vertices.push(Math.sin(u*1.77)*radius,
        -1.76*t+0.15*t*t*Math.cos(u*Math.PI*2),
        -(Math.cos(u*1.77)*radius)*0.72-0.10-0.19*t+0.055*t*Math.cos(u*Math.PI*6));
      if(row<12&&column<20){
        const a=row*21+column;
        indices.push(a,a+1,a+21,a+1,a+22,a+21);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

function hoodGeometry(){
  const outline=[[0,0.60],[0.23,0.51],[0.36,0.22],[0.39,-0.04],[0.24,-0.16],[0,-0.19],[-0.24,-0.16],[-0.39,-0.04],[-0.36,0.22],[-0.23,0.51]];
  const points:number[]=[], indices:number[]=[];
  for(const [scale,depth,rise] of [[0.86,0.33,0],[1,0.28,0],[0.96,-0.09,0.018],[0.71,-0.34,0.068],[0,-0.43,0.18]]){
    for(const [x,y] of outline)points.push(x*scale,y*scale+rise,depth);
  }
  for(let row=0;row<4;row++)for(let i=0;i<outline.length;i++){
    const a=row*10+i,b=row*10+(i+1)%10;
    indices.push(a,b,a+10,b,b+10,a+10);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

export function buildConjurador(temporal:boolean){
  const rig=makeRig();
  const {root,body,head,limbs,plate,orb,axle,mesh,pivot}=rig;
  const steel=metal(temporal?0xb4c8d1:0xd0c7da), graphite=metal(0x34334b);
  const fabric=metal(temporal?0x244889:0x71399f);fabric.side=THREE.DoubleSide;
  const edge=metal(temporal?0xdcae56:0xa960bd);
  const energy=glow(temporal?0x54ffae:0x85eaff);
  const color=temporal?0x53eeff:0xe186ff;
  const cape=pivot(body,0,1.96);
  mesh(cape,capeGeometry(),fabric);
  const hem=new THREE.CatmullRomCurve3(Array.from({length:25},(_,i)=>{
    const u=i/12-1;
    return new THREE.Vector3(Math.sin(u*1.77)*.89,-1.76+.15*Math.cos(u*Math.PI*2),
      -Math.cos(u*1.77)*.89*.72-.295+.055*Math.cos(u*Math.PI*6));
  }));
  mesh(cape,new THREE.TubeGeometry(hem,28,.018,5,false),edge);
  const crest=pivot(cape,0,-.61,-.59);
  const seal=mesh(crest,new THREE.TorusGeometry(.126,.014,6,22),edge);
  seal.scale.y=temporal?1:1.28;
  if(temporal){
    plate(crest,edge,.017,.104,.017,0,.042,0);
    plate(crest,edge,.074,.017,.017,.034,-.01,0).rotation.z=-.42;
  }else{
    const gem=mesh(crest,new THREE.OctahedronGeometry(.060),energy);
    gem.scale.y=1.7;
  }
  orb(body,fabric,0.63,0.16,0.33,0,2.025,-0.018);
  plate(body,graphite,0.48,0.41,0.41,0,1.34);
  plate(body,steel,0.54,0.24,0.44,0,1.065);
  for(const side of [-1,1]){
    plate(body,steel,0.335,0.41,0.49,side*0.16,1.68,0.04).rotation.z=side*0.25;
    plate(body,temporal?edge:energy,0.15,0.027,0.035,side*0.16,1.74,0.29).rotation.z=side*0.33;
  }
  axle(body,edge,.13,.13,.065,0,1.94,.315).rotation.x=Math.PI/2;
  if(!temporal)orb(body,energy,.095,.095,.017,0,1.94,.357);
  const faceSilver=metal(temporal?0x99afb6:0xd9cddc);
  const faceShade=metal(temporal?0x253741:0x4b345b);
  mesh(head,sculptHead(temporal?'senhorTempo':'magico'),sculptPaint(faceSilver));
  const vents=temporal?[-.048,-.079]:[-.032];
  for(const side of [-1,1])for(const y of vents){
    const vent=plate(head,faceShade,.052,.012,.013,side*.164,y,temporal?.322:.335);
    vent.rotation.z=side*.40;vent.rotation.y=side*.33;
  }
  const nose=mesh(head,maskSurface([[.045,.036,.368],[.085,.046,.406],[.129,.025,.391],[.184,.025,.354]]),faceSilver);
  nose.position.z=.006;
  plate(head,faceShade,temporal?.118:.142,.012,.014,0,-.037,temporal?.354:.364).rotation.z=temporal?0:.07;
  for(const side of [-1,1]){
    const socket=mesh(head,eyeAperture(.138,.105,1),faceShade,side*.104,.160,temporal?.342:.349);
    socket.rotation.z=side*.16;socket.rotation.y=side*.15;
    const eye=mesh(head,eyeAperture(.103,.056,1),energy,side*.102,.164,temporal?.359:.366);
    eye.rotation.z=side*.17;eye.rotation.y=side*.15;
    plate(head,faceShade,.086,.015,.014,side*.167,.012,.326).rotation.z=-side*.59;
  }
  const hands=temporal?pivot(head,0,0.68,0.317):null;
  if(temporal){
    axle(head,edge,.66,.68,.042,0,.315,0,28);
    axle(head,fabric,.61,.67,.071,0,.352,0,28);
    axle(head,fabric,.011,.46,.95,0,.83,0,24);
    for(const [x,y,z,r] of [[0,.68,.282,.15],[-.225,.545,.24,.101],[.225,.545,.24,.101],[0,.947,.15,.089],[-.102,.826,.204,.069],[.102,.826,.204,.069],[0,1.127,.062,.049]]){
      axle(head,edge,r,r,.032,x,y,z,16).rotation.x=Math.PI/2;
      axle(head,metal(0x346fa3),r*.78,r*.78,.027,x,y,z+.018,16).rotation.x=Math.PI/2;
    }
    if(hands){
      plate(hands,energy,.018,.105,.012,0,.048,.009);
      plate(hands,edge,.081,.020,.012,.035,0,.012).rotation.z=-.38;
    }
  }else{
    mesh(head,hoodGeometry(),fabric);
    const rim=new THREE.TorusGeometry(.107,.014,5,12);
    mesh(body,rim,edge,0,1.94,.357);
  }
  const effects=pivot(body,0,0.85);
  const effect=glow(color);effect.transparent=true;effect.depthWrite=false;effect.opacity=.68;
  const bands=[1.10,0.84].map((r,i)=>{
    const band=mesh(effects,new THREE.TorusGeometry(r,.021,5,34),effect,0,i*.48,0);
    band.rotation.x=Math.PI*.45+i*.32;return band;
  });
  effects.visible=false;
  const sparks=limbs.map(({side,shoulder,elbow,hip,knee})=>{
    orb(shoulder,steel,.208,.149,.21);
    axle(shoulder,steel,.091,.111,.30,0,-.185);
    orb(elbow,graphite,.11,.11,.112);
    axle(elbow,steel,.110,.084,.298,0,-.169);
    plate(elbow,temporal?edge:energy,.040,.164,.03,side*.055,-.155,.103);
    plate(elbow,graphite,.16,.15,.17,0,-.34,.025);
    for(const x of [-.05,0,.05])plate(elbow,steel,.044,.099,.064,x,-.414,.062);
    axle(hip,steel,.139,.127,.356,0,-.192);
    orb(knee,graphite,.114,.105,.117);
    axle(knee,steel,.126,.082,.335,0,-.212);
    plate(knee,steel,.235,.13,.389,0,-.434,.081);
    const spark=pivot(elbow,0,-.52,.09);
    orb(spark,glow(color),.132,.13,.132);
    spark.visible=false;
    return spark;
  });
  rig.finish();
  return {root,animate(dt:number,t:number,speed:number,grounded:boolean,landing:number,punch:number,special:number,_driving:boolean,running:boolean,airMotion:number){
    rig.animate(dt,t,speed,grounded,landing,punch,special);
    const flow=(running&&speed>.18?.24:0)+(grounded?0:.20)+airMotion*.23;
    const worldTilt=.16+speed*.19+flow+Math.sin(t*4)*.029;
    cape.rotation.x=Math.max(.11,worldTilt-body.rotation.x);
    cape.rotation.z=Math.sin(t*3)*(.033+speed*.031);
    if(hands)hands.rotation.z=-t*.8;
    effects.visible=special>.03;
    effects.rotation.y=t*2.2;
    effects.scale.setScalar(.76+special*.33);
    bands[1].rotation.z=t*.75;
    for(const [i,spark] of sparks.entries()){
      spark.visible=special>.03;
      spark.scale.setScalar(special*(.92+.12*Math.sin(t*10+i)));
    }
  }};
}
