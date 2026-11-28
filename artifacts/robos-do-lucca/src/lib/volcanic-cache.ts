import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const volcanicCachePoint = {x:349,z:7};
export const volcanicCacheReward = 60;

export function buildVolcanicCache(floor:(x:number,z:number)=>number) {
  const root=new THREE.Group();
  root.name='Baú do Distrito Vulcânico';
  const {x,z}=volcanicCachePoint;
  const y=floor(x,z);
  root.position.set(x,y,z);

  const rock=new THREE.DodecahedronGeometry(1,0);
  const matte=new THREE.MeshLambertMaterial({color:0xffffff});
  const transform=new THREE.Object3D();
  const color=new THREE.Color();
  // Leave the gap facing the end of the bridge clear; the rocks sit low beside the lid.
  const border=[[-.74,-.48,.28],[.56,-.61,.35],[.98,.18,.23],[-.57,.68,.19]] as const;
  const rocks=new THREE.InstancedMesh(rock,matte,border.length);
  border.forEach(([dx,dz,size],i)=>{
    transform.position.set(dx,floor(x+dx,z+dz)-y+.055,dz);
    transform.rotation.set(.18*i,i*2.1,.15);
    transform.scale.set(size*1.35,size,size*1.12);
    transform.updateMatrix();rocks.setMatrixAt(i,transform.matrix);
    rocks.setColorAt(i,color.setHex(i%2?0x4b4149:0x39343d));
  });
  rocks.receiveShadow=true;root.add(rocks);

  const chest=new THREE.Group();
  chest.rotation.y=-2.13;
  root.add(chest);
  const panel=new RoundedBoxGeometry(1,1,1,1,.075);
  type Panel=[number,number,number,number,number,number,number];
  function panels(parent:THREE.Group,parts:Panel[]) {
    const batch=new THREE.InstancedMesh(panel,matte,parts.length);
    parts.forEach(([px,py,pz,w,h,d,paint],i)=>{
      transform.position.set(px,py,pz);transform.rotation.set(0,0,0);transform.scale.set(w,h,d);
      transform.updateMatrix();batch.setMatrixAt(i,transform.matrix);
      batch.setColorAt(i,color.setHex(paint));
    });
    batch.receiveShadow=true;parent.add(batch);
  }
  const alloy=0x43727a, trim=0xd99e52, shadow=0x252b36;
  panels(chest,[
    [0,.20,0,1.06,.38,.71,alloy],[0,.05,0,1.11,.09,.75,shadow],
    [0,.38,0,1.08,.07,.74,trim],[0,.414,0,.93,.035,.60,shadow],
    [-.36,.21,.355,.085,.32,.03,trim],[.36,.21,.355,.085,.32,.03,trim],
    [0,.29,.37,.19,.16,.06,trim],
  ]);

  const hinge=new THREE.Group();hinge.position.set(0,.41,-.35);chest.add(hinge);
  panels(hinge,[
    [0,.12,.35,1.09,.25,.74,alloy],
    [-.36,.145,.35,.085,.24,.75,trim],[.36,.145,.35,.085,.24,.75,trim],
    [0,-.005,.35,1.01,.03,.66,shadow],
  ]);
  const spark=new THREE.Mesh(new THREE.OctahedronGeometry(.095),
    new THREE.MeshBasicMaterial({color:0xffc65a}));
  root.add(spark);
  root.visible=false;
  function update(opened:boolean,time:number,visible:boolean) {
    root.visible=visible;
    if(!visible)return;
    hinge.rotation.x=opened ? -1.76 : 0;
    spark.visible=!opened;
    if(!opened) {
      const pulse=.5+.5*Math.sin(time*2.1);
      spark.position.set(0,.95+.09*pulse,0);
      spark.rotation.y=time*1.7;
      spark.scale.setScalar(.81+.34*pulse);
    }
  }
  return {root,update};
}
