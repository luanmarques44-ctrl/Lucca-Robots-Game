import * as THREE from 'three';
import {portalPoint} from './exploration';

export const lairs=[
  {x:338,z:-26,tint:0xff7845,name:'Distrito Vulcânico',hint:'Siga os cristais laranja até o covil do Dragão Mecânico.'},
  {x:265,z:270,tint:0x79e7fd,name:'Porto Espacial',hint:'Siga os cristais azuis para encontrar o Rei dos Raios.'},
  {x:42,z:281,tint:0xff98d5,name:'Vale dos Espinhos',hint:'Siga os cristais rosa até o Titã de Ferro.'},
  {x:37,z:-325,tint:0xcc9eff,name:'Torre do Tempo',hint:'Siga os cristais roxos até o Devorador do Tempo.'},
  {x:339,z:-327,tint:0xffe085,name:'Fortaleza',hint:'Quatro insígnias abrem o caminho da Fortaleza.'},
] as const;
const regionIds=[5,8,7,1,2];
export const regionalGuides=lairs.map((site,id)=>{
  const point=portalPoint(regionIds[id]);
  return {x:point.x-5,z:point.z+3,line:site.hint};
});
export const encounterRadius=15;
export const retreatRadius=27;
export function regionalEncounter(x:number,z:number,defeated:readonly number[]){
  return lairs.findIndex((site,id)=>!defeated.includes(id)&&(id<4||[0,1,2,3].every(key=>defeated.includes(key)))&&
    Math.hypot(x-site.x,z-site.z)<encounterRadius);
}

export function buildLairMarkers(){
  const root=new THREE.Group(), gem=new THREE.OctahedronGeometry(1);
  const base=new THREE.RingGeometry(8.8,9.15,38);
  const markers=lairs.map((site,id)=>{
    const group=new THREE.Group();
    const mat=new THREE.MeshBasicMaterial({color:site.tint,side:THREE.DoubleSide});
    const ring=new THREE.Mesh(base,mat);
    ring.rotation.x=-Math.PI/2;ring.position.set(site.x,0.047,site.z);group.add(ring);
    const sign=new THREE.InstancedMesh(gem,mat,6), transform=new THREE.Matrix4();
    for(let i=0;i<6;i++){
      const t=(i+1)/7;
      const portalX=id===3||id===2?0:300;
      const portalZ=id===3||id===4?-300:id===0?0:300;
      transform.makeScale(0.46,1.35,0.46).setPosition(THREE.MathUtils.lerp(portalX,site.x,t),1.55,THREE.MathUtils.lerp(portalZ,site.z,t));
      sign.setMatrixAt(i,transform);
    }
    group.add(sign);
    const guide=regionalGuides[id];
    const face=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,0.76),mat);
    face.position.set(guide.x,1.45,guide.z);group.add(face);
    const frame=new THREE.Mesh(new THREE.CylinderGeometry(0.40,0.67,1.05,7),new THREE.MeshLambertMaterial({color:0x344c65}));
    frame.position.set(guide.x,0.52,guide.z);group.add(frame);
    const visor=new THREE.Mesh(new THREE.BoxGeometry(0.77,0.23,0.06),new THREE.MeshBasicMaterial({color:0x14263e}));
    visor.position.set(guide.x,1.45,guide.z+0.39);group.add(visor);
    root.add(group);
    return group;
  });
  return {root,update(x:number,z:number,enabled:boolean){
    markers.forEach((marker,id)=>{marker.visible=enabled&&Math.hypot(x-lairs[id].x,z-lairs[id].z)<185;});
  }};
}
