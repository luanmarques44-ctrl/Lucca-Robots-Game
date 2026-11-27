import * as THREE from 'three';
import type { MoveVisual } from '../../data/robot-actions';

export function buildActionEffects(){
  const root=new THREE.Group();
  const paint=new THREE.MeshBasicMaterial({transparent:true,opacity:1,depthWrite:false,toneMapped:false});
  const hoop=new THREE.TorusGeometry(1,.035,6,30);
  const particle=new THREE.OctahedronGeometry(.15);
  const pulse=new THREE.Mesh(hoop,paint);
  pulse.rotation.x=-Math.PI/2;root.add(pulse);
  const fragments=Array.from({length:9},()=>{
    const mesh=new THREE.Mesh(particle,paint);root.add(mesh);return mesh;
  });
  let current:MoveVisual|null=null, age=0;
  let distance=0;
  root.visible=false;
  return {root,start(attack:MoveVisual,origin:THREE.Vector3,yaw:number,reach=attack.reach){
    current=attack; age=0; distance=reach;
    root.position.copy(origin);root.rotation.y=yaw;root.visible=true;
    paint.color.setHex(attack.color);
  },update(dt:number){
    if(!current)return;
    age+=dt;
    const t=age/.52;
    if(t>=1){root.visible=false;current=null;return;}
    const shape=current.shape;
    const wave=shape!=='orb'&&shape!=='arc'&&shape!=='spikes';
    const radius=shape==='shield'?1.3:Math.max(1,distance*t);
    paint.opacity=1-t*.84;
    pulse.visible=wave;
    pulse.position.y=shape==='clock'?.7:shape==='shield'?1.3:.14;
    pulse.scale.setScalar(radius);
    for(let i=0;i<fragments.length;i++){
      const bit=fragments[i];
      const fan=(i-4)*.17;
      const angle=wave?i*Math.PI*2/9+(shape==='vortex'?t*3:0):fan;
      const particleRadius=shape==='meteor'?distance*.62:radius;
      const spread=shape==='orb'?0:Math.sin(angle)*particleRadius;
      const depth=shape==='orb'?distance*t+(i-4)*.22:Math.cos(angle)*particleRadius;
      const height=shape==='arc'?1.12+.6*Math.sin(i+t*4):shape==='orb'?1.45+Math.sin(i+t*8)*.20:wave?.23+Math.sin(t*Math.PI)*.6:1.05;
      const lifted=shape==='meteor'?(1-t)*(3.6+i*.26):shape==='vortex'?height+i*.24:height;
      bit.position.set(spread,lifted,depth);
      bit.rotation.set(t*4+i,t*7+angle,angle);
      bit.scale.setScalar((shape==='orb'?2.6:shape==='spikes'?1.65:1.1)*(1-t*.54));
      if(shape==='spikes'||shape==='spikeRing')bit.scale.y*=3.1;
    }
  }};
}
