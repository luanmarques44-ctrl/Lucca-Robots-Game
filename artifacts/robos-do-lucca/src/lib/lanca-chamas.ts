import {sculptHead} from './robots/head-sculpts';
import * as THREE from 'three';
import {eyeAperture} from './robots/face';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchRigidPieces } from './static-meshes';

export function buildLancaChamas() {
  const root=new THREE.Group();
  const armor=new THREE.MeshStandardMaterial({color:0x515862,roughness:0.44,metalness:0.35});
  const charcoal=armor.clone();charcoal.color.setHex(0x292c37);
  const crimson=armor.clone();crimson.color.setHex(0xad414c);
  const ember=new THREE.MeshBasicMaterial({color:0xff642b});
  const gold=new THREE.MeshBasicMaterial({color:0xffbb56});
  const pupil=new THREE.MeshBasicMaterial({color:0x41212a});
  const round=new THREE.SphereGeometry(1,12,8);
  const groups:THREE.Group[]=[];
  const pivot=(parent:THREE.Group,x:number,y:number,z=0)=>{
    const group=new THREE.Group();
    group.position.set(x,y,z);parent.add(group);groups.push(group);
    return group;
  };
  function mesh(parent:THREE.Group,geometry:THREE.BufferGeometry,material:THREE.Material,x:number,y:number,z:number){
    const piece=new THREE.Mesh(geometry,material);
    piece.castShadow=material!==ember&&material!==gold;
    piece.position.set(x,y,z);parent.add(piece);
    return piece;
  }
  function plate(parent:THREE.Group,material:THREE.Material,w:number,h:number,d:number,x=0,y=0,z=0){
    return mesh(parent,new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*0.22),material,x,y,z);
  }
  function orb(parent:THREE.Group,material:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const piece=mesh(parent,round,material,x,y,z);
    piece.scale.set(w,h,d);
    return piece;
  }
  function flameGeometry(){
    const profile=[[0,0.12],[0.16,0.34],[0.34,0.44],[0.55,0.41],[0.76,0.30],[0.94,0.20],[1.17,0.001]];
    const geo=new THREE.LatheGeometry(profile.map(([y,r])=>new THREE.Vector2(r,y)),12);
    const positions=geo.getAttribute('position');
    const color=new THREE.Color();
    const values=[];
    for(let i=0;i<positions.count;i++){
      const y=positions.getY(i), sway=Math.sin(y*5)*y*y*0.29;
      positions.setX(i,positions.getX(i)+sway);positions.setZ(i,positions.getZ(i)+y*y*0.12);
      color.setHex(y<0.58?0xffc256:y<0.84?0xff8a36:0xff5a2c);
      values.push(color.r,color.g,color.b);
    }
    geo.setAttribute('color',new THREE.Float32BufferAttribute(values,3));
    return geo;
  }
  const flameShape=flameGeometry();
  const flamePaint=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const suit=pivot(root,0,0);
  plate(suit,charcoal,0.79,0.33,0.53,0,1.08);
  plate(suit,crimson,1.12,0.50,0.65,0,1.66);
  plate(suit,armor,1.18,0.60,0.64,0,1.84);
  plate(suit,charcoal,0.37,0.43,0.24,0,1.49,0.29);
  const core=plate(suit,crimson,0.24,0.24,0.095,0,1.64,0.415);
  core.rotation.z=Math.PI/4;
  for(const side of [-1,1]){
    plate(suit,ember,0.35,0.09,0.085,side*0.27,1.87,0.36).rotation.z=side*0.34;
    plate(suit,crimson,0.14,0.21,0.08,side*0.26,1.23,0.31);
  }
  const head=pivot(suit,0,2.09);
  const crown=pivot(head,0,0);
  mesh(crown,flameShape,flamePaint,0,0,0);
  for(const side of [-1,1]){
    const accent=mesh(crown,flameShape,flamePaint,side*0.24,0.23,-0.12);
    accent.rotation.z=side*-0.31;accent.scale.set(0.53,0.74,0.65);
  }
  const face=sculptHead('lancaChamas');
  const colors:number[]=[];
  const rgb=new THREE.Color(), coreLight=new THREE.Color(0xffd377);
  const vertices=face.getAttribute('position');
  for(let index=0;index<vertices.count;index++){
    const heat=THREE.MathUtils.clamp(.45+vertices.getZ(index)*1.7-Math.abs(vertices.getX(index))*2.5,0,1);
    rgb.setHex(0xff873a).lerp(coreLight,heat);
    colors.push(rgb.r,rgb.g,rgb.b);
  }
  face.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  mesh(head,face,flamePaint,0,0,0).castShadow=false;
  for(const side of [-1,1]){
    const eye=mesh(head,eyeAperture(.19,.112,1),pupil,side*.138,.486,.449);
    eye.rotation.z=side*.48;eye.rotation.y=side*.23;
  }
  const grin=eyeAperture(.137,.065,0);
  mesh(head,grin,pupil,0,.342,.430);
  const limbs=[-1,1].map(side=>{
    const tank=mesh(suit,new THREE.CapsuleGeometry(0.20,0.47,4,12),armor,side*0.315,1.84,-0.48);
    tank.rotation.z=side*0.10;
    plate(suit,crimson,0.34,0.16,0.31,side*0.315,1.66,-0.65);
    plate(suit,ember,0.075,0.43,0.06,side*0.315,1.96,-0.68);
    const hose=new THREE.CatmullRomCurve3([
      new THREE.Vector3(side*0.36,2.04,-0.68),new THREE.Vector3(side*0.37,1.65,-0.72),
      new THREE.Vector3(side*0.24,1.55,-0.70),new THREE.Vector3(side*0.13,1.68,-0.65),
      new THREE.Vector3(side*0.14,1.84,-0.62),
    ]);
    mesh(suit,new THREE.TubeGeometry(hose,10,0.047,6,false),crimson,0,0,0);
    const shoulder=pivot(suit,side*0.70,1.97);
    plate(shoulder,crimson,0.53,0.30,0.59,0,0.05);
    plate(shoulder,armor,0.54,0.27,0.57,0,0.12);
    plate(shoulder,crimson,0.46,0.064,0.06,0,0.062,0.294).rotation.z=side*0.13;
    plate(shoulder,crimson,0.065,0.12,0.062,side*0.18,0.02,0.296);
    plate(shoulder,charcoal,0.28,0.37,0.29,0,-0.25);
    const elbow=pivot(shoulder,0,-0.46);
    orb(elbow,charcoal,0,0,0,0.174,0.18,0.17);
    plate(elbow,crimson,0.41,0.41,0.39,0,-0.21);
    plate(elbow,armor,0.37,0.36,0.38,0,-0.20,0.04);
    plate(elbow,gold,0.20,0.07,0.06,0,-0.29,0.24);
    plate(elbow,charcoal,0.27,0.20,0.27,0,-0.53);
    const hip=pivot(suit,side*0.29,1.06);
    plate(hip,armor,0.40,0.45,0.42,0,-0.22);
    plate(hip,crimson,0.13,0.32,0.06,side*0.07,-0.21,0.219);
    const knee=pivot(hip,0,-0.52);
    plate(knee,crimson,0.38,0.30,0.34,0,0.015,0.06);
    plate(knee,armor,0.42,0.39,0.43,0,-0.22);
    plate(knee,crimson,0.24,0.20,0.08,0,-0.19,0.232);
    plate(knee,charcoal,0.15,0.13,0.055,0,-0.19,0.274);
    plate(knee,charcoal,0.45,0.17,0.61,0,-0.45,0.11);
    return {side,shoulder,elbow,hip,knee};
  });
  for(const group of groups)batchRigidPieces(group,group.children.filter((object):object is THREE.Mesh=>object instanceof THREE.Mesh));
  let stride=0, gait=0;
  return {root,animate(dt:number,time:number,speed:number,grounded:boolean,landing:number,punch:number,special:number,_driving:boolean,running:boolean,airMotion:number){
    const blend=1-Math.exp(-dt*13);
    const approach=(from:number,to:number)=>THREE.MathUtils.lerp(from,to,blend);
    gait=approach(gait,grounded?speed:0);
    stride+=dt*(5+speed*8)*gait;
    suit.position.y=approach(suit.position.y,Math.abs(Math.sin(stride))*gait*0.055-landing*0.11);
    suit.rotation.x=approach(suit.rotation.x,gait*(running?.26:.13)+landing*.19+airMotion*.11);
    crown.scale.set(1+0.04*Math.cos(time*8),1+0.095*Math.sin(time*10)+special*0.19,1);
    crown.rotation.z=Math.sin(time*7)*(.09+airMotion*.12);
    for(const {side,shoulder,elbow,hip,knee} of limbs){
      const step=Math.sin(stride)*gait*side;
      const reach=Math.sign(punch)===side?Math.abs(punch):special*0.4;
      shoulder.rotation.x=approach(shoulder.rotation.x,-step*0.59-reach*1.55+(grounded?0:-0.28));
      shoulder.rotation.z=approach(shoulder.rotation.z,side*(0.17+special*0.25));
      elbow.rotation.x=approach(elbow.rotation.x,-0.17-step*0.26-reach*0.40);
      hip.rotation.x=approach(hip.rotation.x,grounded?step*0.68-landing*0.31:-0.55+side*0.14);
      knee.rotation.x=approach(knee.rotation.x,grounded?Math.max(0,-step)*0.65+landing*0.62:0.72);
    }
  }};
}
