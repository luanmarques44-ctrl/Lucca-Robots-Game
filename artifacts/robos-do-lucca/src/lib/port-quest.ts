import * as THREE from 'three';
import port from '../data/port-quest.json';

type Position = {x:number;y:number;z:number};
export function crossesFlightRing(from:Position,to:Position,ring:Position) {
  const distance=to.z-from.z;
  if(distance===0) return false;
  const crossing=(ring.z-from.z)/distance;
  if(crossing<=0 || crossing>1) return false;
  const x=from.x+(to.x-from.x)*crossing-ring.x;
  const y=from.y+(to.y-from.y)*crossing+1.25-ring.y;
  return x*x+y*y<=2.05**2;
}

export function buildPortQuest() {
  const root=new THREE.Group();
  const dormant=new THREE.MeshStandardMaterial({color:0x496374,roughness:0.45});
  const active=new THREE.MeshBasicMaterial({color:0xffcb52});
  const complete=new THREE.MeshBasicMaterial({color:0x44f7c5});
  const hoop=new THREE.TorusGeometry(2.3,0.14,8,42);
  const pavement=new THREE.Mesh(
    new THREE.PlaneGeometry(7,49),new THREE.MeshLambertMaterial({color:0x415968}));
  pavement.rotation.x=-Math.PI/2;
  pavement.position.set(314,0.013,282);
  root.add(pavement);
  const bulb=new THREE.SphereGeometry(0.15,7,5);
  const lamps=new THREE.InstancedMesh(bulb,complete,24);
  const matrix=new THREE.Matrix4();
  for(let i=0;i<24;i++)lamps.setMatrixAt(i,matrix.makeTranslation(i%2?317.3:310.7,0.18,302-Math.floor(i/2)*3.6));
  root.add(lamps);
  const rings=port.rings.map(({x,y,z})=>{
    const ring=new THREE.Mesh<THREE.TorusGeometry,THREE.Material>(hoop,dormant);
    ring.position.set(x,y,z);root.add(ring);
    return ring;
  });
  function update(count:number,time:number,visible:boolean){
    root.visible=visible;
    if(!visible)return;
    lamps.visible=count===rings.length;
    rings.forEach((ring,i)=>{
      ring.material=i<count?complete:i===count?active:dormant;
      ring.scale.setScalar(i===count?1+0.025*Math.sin(time*5):1);
    });
  }
  return {root,update};
}
