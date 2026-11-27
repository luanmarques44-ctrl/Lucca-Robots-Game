import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canopyGeometry, grassSurface, grassTuftGeometry, palmFrondGeometry } from './plaza-vegetation';

export type PlazaStage = 'arrival' | 'cell' | 'return' | 'lit';
export const PLAZA_GOALS: Record<PlazaStage, string> = {
  arrival: 'Siga as luzes e fale com Lumi',
  cell: 'Pegue a célula com um salto duplo',
  return: 'Leve a célula até Lumi',
  lit: 'Farol aceso! Siga as luzes até a torre.',
};

interface Solid {
  x: number;
  z: number;
  radius: number;
  bottom: number;
  top: number;
}

const PLAYER_RADIUS = 0.43;
const PLAYER_HEIGHT = 2.7;

export function moveInPlaza(position: THREE.Vector3, dx: number, dy: number, dz: number, solids: readonly Solid[], ground?: (x:number,z:number)=>number, extra:readonly Solid[] = []) {
  const overlaps = (solid: Solid, x: number, z: number, padding: number) =>
    Math.hypot(x - solid.x, z - solid.z) < solid.radius + padding;
  const blocked = (x: number, z: number) => [solids,extra].some(group=>group.some(solid =>
    position.y < solid.top - 0.001 && position.y + PLAYER_HEIGHT > solid.bottom &&
    overlaps(solid, x, z, PLAYER_RADIUS)));

  const x = THREE.MathUtils.clamp(position.x + dx, ground?-448:-8, ground?448:8);
  const z = THREE.MathUtils.clamp(position.z + dz, ground?-448:-11.4, ground?448:15);
  if (!blocked(x, position.z)) position.x = x;
  if (!blocked(position.x, z)) position.z = z;

  const nextY = position.y + dy;
  if (dy <= 0) {
    let floor = ground?.(position.x,position.z) ?? 0;
    for (const group of [solids,extra]) for (const solid of group) {
      if (position.y >= solid.top - 0.001 && nextY <= solid.top &&
        overlaps(solid, position.x, position.z, PLAYER_RADIUS)) {
        floor = Math.max(floor, solid.top);
      }
    }
    if (nextY <= floor) {
      position.y = floor;
      return 'floor';
    }
  } else {
    let ceiling = Infinity;
    for (const group of [solids,extra]) for (const solid of group) {
      if (position.y + PLAYER_HEIGHT <= solid.bottom && nextY + PLAYER_HEIGHT >= solid.bottom &&
        overlaps(solid, position.x, position.z, PLAYER_RADIUS)) {
        ceiling = Math.min(ceiling, solid.bottom - PLAYER_HEIGHT);
      }
    }
    if (ceiling !== Infinity) {
      position.y = ceiling;
      return 'ceiling';
    }
  }
  position.y = nextY;
  return 'air';
}

// Alpha fades along the widening beam. One translucent mesh points toward the bridge.
function bridgeBeam(origin:THREE.Vector3, target:THREE.Vector3) {
  const direction=target.clone().sub(origin);
  const g=new THREE.CylinderGeometry(0.92,0.13,direction.length(),12,1,true);
  const pos=g.getAttribute('position'), colors=[];
  for(let i=0;i<pos.count;i++) colors.push(1,0.93,0.56,pos.getY(i)>0?0.012:0.21);
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  const beam=new THREE.Mesh(g,new THREE.MeshBasicMaterial({
    color:0xffedab,vertexColors:true,transparent:true,depthWrite:false,
    blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false,
  }));
  beam.position.copy(origin).lerp(target,0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
  beam.visible=false;
  return beam;
}

export function buildLighthousePlaza() {
  const root = new THREE.Group();
  const solids: Solid[] = [];
  const matte = (color: number) => new THREE.MeshLambertMaterial({ color });
  const glow = (color: number) => new THREE.MeshBasicMaterial({ color });
  const lawn = grassSurface(), stone = matte(0xffeac8), base = matte(0x224b65);
  const inset = matte(0xb79c6b), bark = matte(0xaf8055);
  const metal = new THREE.MeshStandardMaterial({ color:0x387f9f, roughness:0.48, metalness:0.25 });
  const blue = matte(0x378eb3);
  const aqua = glow(0x60efdf), gold = glow(0xffdb77), off = matte(0x6e879c);
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const softBox = new RoundedBoxGeometry(1,1,1,2,0.20);
  const dome = new THREE.SphereGeometry(1,16,5,0,Math.PI*2,0,Math.PI/2);
  const roundPad = new THREE.CylinderGeometry(1,1,1,64);
  const frond = palmFrondGeometry(), canopy = canopyGeometry(), tuft = grassTuftGeometry();
  const leafPaint = new THREE.MeshLambertMaterial({ color:0x659e3b, vertexColors:true, side:THREE.DoubleSide });
  const crownPaint = new THREE.MeshLambertMaterial({ color:0x69a84d, vertexColors:true });
  const grassPaint = new THREE.MeshLambertMaterial({ color:0x99bd66, vertexColors:true, side:THREE.DoubleSide });
  const windowGlass = new THREE.MeshPhongMaterial({ color:0x25526d, specular:0xbcecff, shininess:96 });
  const windowGlint = matte(0x87cad3);
  const towerColumn = new THREE.CylinderGeometry(1,1,1,32);
  const trunkSection = new THREE.CylinderGeometry(0.77,1,1,9);
  const orb = new THREE.IcosahedronGeometry(1, 1);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
  const diamond = new THREE.OctahedronGeometry(1);
  function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, w: number, h = w, d = w) {
    const piece = new THREE.Mesh(geometry, material);
    piece.position.set(x, y, z);
    piece.scale.set(w, h, d);
    piece.receiveShadow = true;
    root.add(piece);
    return piece;
  }

  function solidCylinder(material: THREE.Material, x: number, bottom: number, z: number, radius: number, height: number) {
    solids.push({ x, z, radius, bottom, top: bottom + height });
    return mesh(cylinder, material, x, bottom + height / 2, z, radius, height, radius);
  }

  mesh(roundPad,inset,0,-0.34,0,14.4,0.6,17.7);
  mesh(roundPad,lawn,0,-0.085,0,14.2,0.13,17.5);
  mesh(roundPad,stone,0,-0.15,0,13,0.3,17);
  const annulus = (inner:number,outer:number,material:THREE.Material,y:number) => {
    const trim=mesh(new THREE.RingGeometry(inner,outer,72),material,0,y,0,1,17/13,1);
    trim.rotation.x=-Math.PI/2;
  };
  annulus(12.56,12.92,inset,0.014);
  annulus(12.65,12.80,metal,0.018);
  annulus(8.81,8.87,inset,0.008);
  annulus(6.52,6.60,inset,0.009);
  // Fine brass keys divide the perimeter into pavers like the dial of a clock.
  for(let i=0;i<64;i++){
    const angle=i*Math.PI/32;
    const key=mesh(cube,inset,12.12*Math.sin(angle),0.012,15.85*Math.cos(angle),
      i%4===0?0.12:0.05,0.01,i%4===0?0.65:0.34);
    key.rotation.y=angle;
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = side * (14 + i * 4.2), z = -24 - (i % 3) * 6;
      const height = 8 + ((i * 11 + 4) % 15);
      solids.push({x,z,radius:1.95,bottom:0,top:height+0.5});
      mesh(towerColumn,windowGlass,x,height*0.45,z,1.7,height*0.90,1.7);
      for (let mullion=0; mullion<10; mullion++) {
        const angle=mullion*Math.PI/5;
        const column=mesh(cube,mullion%3===0?stone:windowGlint,
          x+1.7*Math.sin(angle),height*0.47,z+1.7*Math.cos(angle),0.10,height*0.84,0.12);
        column.rotation.y=angle;
      }
      for(let level=0;level<4;level++){
        const y=height*(0.15+level*0.21);
        const radius=1.9-0.085*level;
        mesh(towerColumn,windowGlass,x,y,z,radius-0.1,height*0.10,radius-0.1);
        mesh(towerColumn,stone,x,y+height*0.05,z,radius,0.17,radius);
        if (i < 4) for (const a of [0.2,1.2,2.25,3.6,4.75,5.65]) {
          mesh(canopy,crownPaint,x+Math.sin(a)*radius*0.88,y+height*0.05+0.14,z+Math.cos(a)*radius*0.88,0.34,0.22,0.32);
        }
      }
      const roofY=height*0.90;
      mesh(dome,windowGlass,x,roofY,z,1.58,height+0.46-roofY,1.58);
      mesh(towerColumn,windowGlint,x,roofY+0.22,z,1.58,0.057,1.58);
      mesh(cylinder,inset,x,roofY,z,1.68,0.15,1.68);
    }
  }
  for (let z = 13; z >= 2; z -= 1.45) {
    mesh(cylinder,inset,0,0.010,z,0.55,0.018,0.33);
    mesh(cylinder,aqua,0,0.025,z,0.35,0.014,0.18);
  }

  const up = new THREE.Vector3(0,1,0);
  function branch(from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) {
    const span = to.clone().sub(from);
    const mid = from.clone().lerp(to,0.5);
    const piece = mesh(trunkSection,material,mid.x,mid.y,mid.z,radius,span.length()+0.035,radius);
    piece.quaternion.setFromUnitVectors(up,span.normalize());
    piece.castShadow = true;
  }
  for (const side of [-1, 1]) {
    for (const [index,z] of [-14, -7, 0, 7, 13, -53, -47].entries()) {
      const x = side * (index < 5 ? 8.8 + Math.cos(z) * 0.7 : index===5 ? 19 : 33);
      const palm = (index + (side===1 ? 1 : 0)) % 3 !== 1;
      const height = palm ? 3.4 + 0.31 * (index % 3) : 2.9;
      solidCylinder(base, x, 0, z, 1.1, 0.16);
      solids.push({x,z,radius:0.29,bottom:0.16,top:height});
      mesh(towerColumn,stone,x,0.12,z,1.15,0.12,1.15);
      mesh(towerColumn,lawn,x,0.19,z,1.08,0.06,1.08);

      // These planting beds sit to the sides of the lit route and leave the centre playable.
      mesh(roundPad,lawn,x-side*1.14,0.009,z,2.7,0.025,1.94).rotation.y=side*0.30;
      for (let i=0;i<96;i++) {
        const angle=i*2.39996, spread=Math.sqrt((i+0.5)/96);
        const tx=x-side*1.13+2.53*spread*Math.cos(angle);
        const tz=z+1.56*spread*Math.sin(angle);
        if (Math.hypot(tx-x,tz-z)<1.11) continue;
        const scale=0.72+(i%9)*0.12;
        mesh(tuft,grassPaint,tx,0.024,tz,scale,scale,scale).rotation.y=angle;
      }

      const foot=new THREE.Vector3(x,0.21,z);
      if (palm) {
        const crown=new THREE.Vector3(x+side*0.56,height,z+0.34*Math.sin(z));
        let from=foot;
        for (let segment=1;segment<=6;segment++) {
          const t=segment/6;
          const to=foot.clone().lerp(crown,t);
          to.x=THREE.MathUtils.lerp(foot.x,crown.x,t*t);
          const radius=0.23-0.016*segment;
          branch(from,to,radius,bark);
          mesh(trunkSection,inset,to.x,to.y-0.075,to.z,radius*0.96,0.025,radius*0.96);
          from=to;
        }
        mesh(canopy,crownPaint,crown.x,crown.y,crown.z,0.32,0.28,0.31);
        for (let i=0;i<10;i++) {
          const scale=0.85+(i%4)*0.11;
          const blade=mesh(frond,leafPaint,crown.x,crown.y,crown.z,scale,scale,scale);
          blade.rotation.set(0,i*2.39996+z,0.22-(i%3)*0.18,'YXZ');
          blade.castShadow=i%2===0;
        }
      } else {
        const fork=new THREE.Vector3(x+side*0.19,height-0.95,z);
        branch(foot,fork,0.26,bark);
        for (let i=0;i<7;i++) {
          const angle=i*2.39996;
          const spread=0.43+(i%4)*0.33;
          const tip=new THREE.Vector3(x+Math.cos(angle)*spread,height+0.55+(i%4)*0.37,z+Math.sin(angle)*spread);
          branch(fork,tip,0.094,bark);
          const cluster=mesh(canopy,crownPaint,tip.x,tip.y,tip.z,1.24-(i%3)*0.15,0.85+(i%3)*0.18,1.11);
          cluster.rotation.y=angle;
          cluster.castShadow=true;
        }
      }
    }
    for (const z of [-11, 5, 11]) {
      solids.push({ x: side * 5.8, z, radius: 0.29, bottom: 0, top: 1.2 });
      mesh(diamond, aqua, side * 5.8, 0.64, z, 0.34, 0.82, 0.34).rotation.z = side * 0.28;
      mesh(diamond, blue, side * 6.4, 0.34, z + 0.25, 0.25, 0.48, 0.24);
    }
  }

  const npc = new THREE.Vector3(0, 0, 1.8);
  solids.push({ x: npc.x, z: npc.z, radius: 0.57, bottom: 0, top: 1.79 });
  mesh(cylinder,inset,npc.x,0.024,npc.z,1.12,0.048,1.12);
  mesh(cylinder,blue,npc.x,0.053,npc.z,1.04,0.018,1.04);
  for (const side of [-1,1]){
    mesh(softBox,base,side*0.24,0.23,npc.z+0.04,0.35,0.31,0.51);
    mesh(softBox,stone,side*0.24,0.17,npc.z+0.21,0.32,0.10,0.22);
    mesh(orb,inset,side*0.49,1.40,npc.z,0.105,0.16,0.13);
  }
  mesh(softBox,base,npc.x,0.77,npc.z,0.83,0.82,0.51);
  mesh(softBox,blue,npc.x,0.86,npc.z+0.22,0.67,0.54,0.16);
  mesh(orb,gold,npc.x,0.94,npc.z+0.30,0.09,0.09,0.038);
  mesh(softBox,blue,npc.x,1.46,npc.z,0.97,0.65,0.67);
  mesh(softBox,base,npc.x,1.47,npc.z+0.30,0.80,0.44,0.10);
  for(const side of [-1,1]) mesh(softBox,aqua,side*0.18,1.52,npc.z+0.36,0.115,0.13,0.033);
  mesh(softBox,aqua,npc.x,1.39,npc.z+0.356,0.12,0.033,0.02);
  mesh(softBox,blue,-0.51,0.85,npc.z,0.24,0.51,0.28);
  const arm=mesh(softBox,blue,0.53,1.03,npc.z,0.25,0.56,0.28);
  const cue = mesh(diamond, gold, 0, 2.25, npc.z, 0.19, 0.25, 0.19);

  const towerZ = -8.7;
  solidCylinder(base, 0, 0, towerZ, 1.83, 0.8);
  solidCylinder(metal, 0, 0.8, towerZ, 1.12, 4.45).castShadow = true;
  for (const y of [1.1, 2.8, 4.7]) mesh(cylinder, stone, 0, y, towerZ, 1.22, 0.12, 1.22);
  for (const x of [-0.48, 0.48]) {
    mesh(cube, aqua, x, 3.1, towerZ + 0.98, 0.09, 2.25, 0.07);
  }
  const glass=new THREE.MeshPhongMaterial({color:0xb0fbf3,transparent:true,opacity:0.26,shininess:80,depthWrite:false});
  mesh(cylinder,glass,0,5.81,towerZ,0.84,1.10,0.84);
  for (let i=0;i<6;i++){
    const a=i*Math.PI/3;
    mesh(cylinder,inset,0.82*Math.sin(a),5.81,towerZ+0.82*Math.cos(a),0.044,1.1,0.044);
  }
  const beacon = mesh(orb,off,0,5.81,towerZ,0.48,0.52,0.48);
  // Keep the lamp and the cap solid, including the space between them.
  solids.push({ x: 0, z: towerZ, radius: 0.86, bottom: 5.25, top: 6.385 });
  solidCylinder(base, 0, 6.385, towerZ, 1.15, 0.19);
  const halo = mesh(new THREE.TorusGeometry(1.33, 0.05, 6, 24), gold, 0, 5.68, towerZ, 1);
  halo.rotation.x = Math.PI / 2;
  const beam = bridgeBeam(new THREE.Vector3(0,5.81,towerZ),new THREE.Vector3(5,0.10,-13));
  root.add(beam);
  solidCylinder(base, -3.5, 0, -3.8, 1.18, 0.74);
  solidCylinder(blue, -3.5, 0.74, -3.8, 1.18, 0.12);
  solidCylinder(base, 3.5, 0, -3.8, 1.18, 1.05);
  solidCylinder(blue, 3.5, 1.05, -3.8, 1.18, 0.12);
  const cell = mesh(diamond, aqua, 0, 3.6, -5.6, 0.46, 0.77, 0.46);
  mesh(cylinder, blue, 0, 0.025, -5.6, 1.65, 0.05, 1.65);
  mesh(new THREE.TorusGeometry(1.19, 0.06, 6, 24), aqua, 0, 0.06, -5.6, 1).rotation.x = Math.PI / 2;

  // The plaza repeats the same geometry and paint across the skyline, paving and trees.
  // Draw those copies together, keeping the moving hand, beacons and cell independent.
  const moving = new Set<THREE.Object3D>([arm,cue,cell,beacon,halo,beam]);
  const batches = new Map<string,THREE.Mesh<THREE.BufferGeometry,THREE.Material>[]>();
  for (const part of root.children) {
    if (!(part instanceof THREE.Mesh) || moving.has(part) || Array.isArray(part.material)) continue;
    const key = [part.geometry.uuid,part.material.uuid,part.castShadow,part.receiveShadow].join('/');
    const batch = batches.get(key) ?? [];
    batch.push(part);
    batches.set(key,batch);
  }
  for (const batch of batches.values()) {
    if (batch.length < 2) continue;
    const first = batch[0];
    const copies = new THREE.InstancedMesh(first.geometry, first.material, batch.length);
    copies.castShadow=first.castShadow;
    copies.receiveShadow=first.receiveShadow;
    batch.forEach((part,i)=>{part.updateMatrix();copies.setMatrixAt(i,part.matrix);root.remove(part);});
    copies.computeBoundingSphere();
    root.add(copies);
  }

  function update(now: number, stage: PlazaStage) {
    cue.visible = stage === 'arrival' || stage === 'return';
    cue.position.y = 2.25 + Math.sin(now * 3) * 0.17;
    cue.rotation.y = now * 1.8;
    arm.rotation.z = cue.visible ? 0.55 + Math.sin(now * 4) * 0.38 : 0.12;
    cell.visible = stage === 'arrival' || stage === 'cell';
    cell.rotation.y = now * 1.4;
    cell.position.y = 3.6 + Math.sin(now * 2.8) * 0.18;
    beacon.material = stage === 'lit' ? gold : off;
    halo.visible = stage === 'lit';
    beam.visible = stage === 'lit';
    halo.scale.setScalar(1 + Math.sin(now * 3) * 0.09);
  }

  return { root, npc, cell, solids, update };
}
