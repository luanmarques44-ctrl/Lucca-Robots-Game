import * as THREE from 'three';

export type PlazaStage = 'arrival' | 'cell' | 'return' | 'lit';
export const PLAZA_GOALS: Record<PlazaStage, string> = {
  arrival: 'Siga as luzes e fale com Lumi',
  cell: 'Pegue a célula usando a mochila a jato',
  return: 'Leve a célula até Lumi',
  lit: 'Farol aceso! Explore a praça ou vá à Arena.',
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

export function buildLighthousePlaza() {
  const root = new THREE.Group();
  const solids: Solid[] = [];
  const matte = (color: number) => new THREE.MeshLambertMaterial({ color });
  const glow = (color: number) => new THREE.MeshBasicMaterial({ color });
  const lawn = matte(0x39905f), stone = matte(0xc0d8d4), base = matte(0x183b54);
  const inset = matte(0x7db6bf), bark = matte(0x48534c);
  const metal = new THREE.MeshStandardMaterial({ color:0x387f9f, roughness:0.48, metalness:0.25 });
  const blue = matte(0x378eb3), leaf = matte(0x489e67), mint = matte(0x77c982);
  const aqua = glow(0x60efdf), gold = glow(0xffdb77), off = matte(0x6e879c);
  const cube = new THREE.BoxGeometry(1, 1, 1);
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

  mesh(cube, lawn, 0, -0.27, 0, 28, 0.5, 34);
  mesh(cylinder, stone, 0, -0.15, 0, 13, 0.3, 17);
  for (const radius of [6.6, 9, 11.7]) {
    const trim = mesh(new THREE.RingGeometry(radius - 0.032, radius, 64), inset, 0, 0.003, 0, 1, 1.3, 1);
    trim.rotation.x = -Math.PI / 2;
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = side * (14 + i * 4.2), z = -24 - (i % 3) * 6;
      const height = 8 + ((i * 11 + 4) % 15);
      solids.push({x,z,radius:1.95,bottom:0,top:height+0.5});
      mesh(cube, metal, x, height * 0.5, z, 3, height, 2.7);
      mesh(cube, inset, x - side * 1.16, height * 0.54, z + 1.35, 0.18, height * 0.83, 0.18);
      mesh(cube, leaf, x, height + 0.25, z, 3, 0.5, 2.65);
      mesh(cube, aqua, x, height - 0.3, z + 1.36, 2.6, 0.12, 0.12);
    }
  }
  for (let z = 13; z >= 2; z -= 1.45) {
    mesh(cube, base, 0, 0.006, z, 2.1, 0.012, 0.6);
    mesh(cube, aqua, 0, 0.019, z, 0.76, 0.012, 0.16);
  }

  for (const side of [-1, 1]) {
    for (const z of [-14, -7, 0, 7, 13]) {
      const x = side * (8.8 + Math.cos(z) * 0.7);
      solidCylinder(base, x, 0, z, 1.3, 0.24);
      solidCylinder(bark, x, 0.24, z, 0.24, 2.11).castShadow = true;
      mesh(orb, leaf, x, 2.8, z, 1.5, 1.58, 1.37).castShadow = true;
      mesh(orb, mint, x + side * 0.66, 3.05, z + 0.38, 0.96, 1.01, 0.92);
    }
    for (const z of [-11, 5, 11]) {
      solids.push({ x: side * 5.8, z, radius: 0.29, bottom: 0, top: 1.2 });
      mesh(diamond, aqua, side * 5.8, 0.64, z, 0.34, 0.82, 0.34).rotation.z = side * 0.28;
      mesh(diamond, blue, side * 6.4, 0.34, z + 0.25, 0.25, 0.48, 0.24);
    }
  }

  const npc = new THREE.Vector3(0, 0, 1.8);
  solids.push({ x: npc.x, z: npc.z, radius: 0.57, bottom: 0, top: 1.79 });
  mesh(cylinder, blue, npc.x, 0.02, npc.z, 1.12, 0.04, 1.12);
  mesh(cube, base, npc.x, 0.75, npc.z, 0.83, 0.8, 0.5);
  mesh(cube, blue, npc.x, 1.48, npc.z, 0.88, 0.62, 0.65);
  mesh(cube, aqua, -0.19, 1.54, 2.135, 0.15, 0.13, 0.03);
  mesh(cube, aqua, 0.19, 1.54, 2.135, 0.15, 0.13, 0.03);
  mesh(cube, base, -0.59, 0.86, npc.z, 0.22, 0.56, 0.25);
  const arm = mesh(cube, blue, 0.59, 1.04, npc.z, 0.25, 0.58, 0.28);
  const cue = mesh(diamond, gold, 0, 2.25, npc.z, 0.19, 0.25, 0.19);

  const towerZ = -8.7;
  solidCylinder(base, 0, 0, towerZ, 1.83, 0.8);
  solidCylinder(metal, 0, 0.8, towerZ, 1.12, 4.45).castShadow = true;
  for (const y of [1.1, 2.8, 4.7]) mesh(cylinder, stone, 0, y, towerZ, 1.22, 0.12, 1.22);
  for (const x of [-0.48, 0.48]) {
    mesh(cube, aqua, x, 3.1, towerZ + 0.98, 0.09, 2.25, 0.07);
  }
  const beacon = mesh(orb, off, 0, 5.68, towerZ, 0.86);
  // Keep the lamp and the cap solid, including the space between them.
  solids.push({ x: 0, z: towerZ, radius: 0.86, bottom: 5.25, top: 6.385 });
  solidCylinder(base, 0, 6.385, towerZ, 1.15, 0.19);
  const halo = mesh(new THREE.TorusGeometry(1.33, 0.05, 6, 24), gold, 0, 5.68, towerZ, 1);
  halo.rotation.x = Math.PI / 2;
  const beaconLight = new THREE.PointLight(0xffca68, 0, 9);
  beaconLight.position.set(0, 5.7, towerZ);
  root.add(beaconLight);
  solidCylinder(base, -3.5, 0, -3.8, 1.18, 0.74);
  solidCylinder(blue, -3.5, 0.74, -3.8, 1.18, 0.12);
  solidCylinder(base, 3.5, 0, -3.8, 1.18, 1.05);
  solidCylinder(blue, 3.5, 1.05, -3.8, 1.18, 0.12);
  const cell = mesh(diamond, aqua, 0, 3.6, -5.6, 0.46, 0.77, 0.46);
  mesh(cylinder, blue, 0, 0.025, -5.6, 1.65, 0.05, 1.65);
  mesh(new THREE.TorusGeometry(1.19, 0.06, 6, 24), aqua, 0, 0.06, -5.6, 1).rotation.x = Math.PI / 2;

  // The plaza repeats the same geometry and paint across the skyline, paving and trees.
  // Draw those copies together, keeping the moving hand, beacons and cell independent.
  const moving = new Set<THREE.Object3D>([arm,cue,cell,beacon,halo]);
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
    beaconLight.intensity = stage === 'lit' ? 24 : 0;
    halo.scale.setScalar(1 + Math.sin(now * 3) * 0.09);
  }

  return { root, npc, cell, solids, update };
}
