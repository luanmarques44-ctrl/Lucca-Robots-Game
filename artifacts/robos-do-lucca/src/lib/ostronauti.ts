import {sculptHead,sculptPaint} from './robots/head-sculpts';
import {glassLens} from './robots/face';
import { batchRigidPieces } from './static-meshes';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const armor = (color: number) => new THREE.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0.24 });

export function buildOstronauti() {
  const root = new THREE.Group();
  const suit = new THREE.Group();
  root.add(suit);

  const blue = armor(0x247cf4);
  const green = armor(0x7ddb31);
  const red = armor(0xf24b41);
  const gold = armor(0xffc138);
  const joints = armor(0x27364a);
  const visor = new THREE.MeshPhysicalMaterial({ color:0x101f38, roughness:.22, metalness:.16, clearcoat:.68, clearcoatRoughness:.24 });
  const light = new THREE.MeshBasicMaterial({ color: 0x8cefff });
  const plume = new THREE.MeshBasicMaterial({ color: 0x33baff });

  function pivot(parent: THREE.Group, x: number, y: number, z = 0) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  }

  function mesh(parent: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
    const part = new THREE.Mesh(geometry, material);
    part.position.set(x, y, z);
    part.castShadow = true;
    parent.add(part);
    return part;
  }

  function plate(parent: THREE.Group, material: THREE.Material, w: number, h: number, d: number, x = 0, y = 0, z = 0) {
    return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * 0.23), material, x, y, z);
  }

  function sphere(parent: THREE.Group, material: THREE.Material, radius: number, x = 0, y = 0, z = 0) {
    return mesh(parent, new THREE.SphereGeometry(radius, 12, 8), material, x, y, z);
  }

  plate(suit, blue, 1.07, 0.78, 0.66, 0, 1.84);
  plate(suit, green, 0.65, 0.57, 0.22, 0, 1.88, 0.32);
  plate(suit, red, 0.74, 0.23, 0.55, 0, 1.42);
  plate(suit, gold, 0.77, 0.26, 0.59, 0, 1.25);
  plate(suit, light, 0.21, 0.075, 0.045, 0, 1.91, 0.44);
  const head = pivot(suit, 0, 2.51);
  mesh(head,sculptHead('ostronauti'),sculptPaint(gold),0,0,0);
  plate(head,blue,.15,.048,.11,0,.392,-.183).rotation.x=-.35;
  plate(head,joints,.17,.10,.053,0,-.263,-.347);
  for(const x of [-.05,0,.05])plate(head,light,.024,.034,.015,x,-.260,-.379);
  mesh(head,glassLens(.451,.307),joints,0,0,.296);
  mesh(head,glassLens(.416,.278),visor,0,0,.331);
  const reflection=new THREE.MeshBasicMaterial({color:0xb5e9ff,transparent:true,opacity:.28,depthWrite:false});
  const shine=mesh(head,new THREE.SphereGeometry(1,18,10),reflection,-.165,.153,.438);
  shine.scale.set(.119,.028,.010);shine.rotation.z=.24;shine.castShadow=false;
  for (const side of [-1, 1]) {
    sphere(head, light, 0.064, side * 0.13, -0.019, 0.493).scale.set(.89,1.19,.32);
    sphere(head, red, 0.13, side * 0.47);
  }
  plate(head, red, 0.13, 0.06, 0.38, 0, 0.42, -0.035);
  plate(suit, joints, 0.8, 0.77, 0.29, 0, 1.97, -0.42);

  const limbs = [-1, 1].map(side => {
    const shoulder = pivot(suit, side * 0.68, 2.04);
    plate(shoulder, blue, 0.47, 0.36, 0.57);
    plate(shoulder, red, 0.29, 0.16, 0.59, side * 0.08, 0.07);
    plate(shoulder, gold, 0.25, 0.35, 0.27, 0, -0.22);
    const elbow = pivot(shoulder, 0, -0.43);
    sphere(elbow, joints, 0.15);
    plate(elbow, side < 0 ? green : gold, 0.35, 0.37, 0.35, 0, -0.22);
    const wrist = pivot(elbow, 0, -0.43);
    plate(wrist, joints, 0.25, 0.18, 0.23, 0, -0.071);
    const fingers = pivot(wrist, 0, -0.13, 0.03);
    for (const x of [-0.075, 0, 0.075]) plate(fingers, blue, 0.056, 0.13, 0.076, x, -0.055);
    plate(wrist, blue, 0.077, 0.135, 0.083, -side * 0.12, -0.08, 0.06);

    const hip = pivot(suit, side * 0.27, 1.18);
    plate(hip, side < 0 ? red : blue, 0.38, 0.48, 0.39, 0, -0.24);
    const knee = pivot(hip, 0, -0.53);
    sphere(knee, joints, 0.16);
    plate(knee, green, 0.37, 0.42, 0.37, 0, -0.24);
    const ankle = pivot(knee, 0, -0.48);
    plate(ankle, blue, 0.4, 0.29, 0.56, 0, -0.02, 0.1);
    plate(ankle, gold, 0.4, 0.11, 0.57, 0, -0.11, 0.11);

    const pack = pivot(suit, side * 0.4, 1.89, -0.59);
    mesh(pack, new THREE.CylinderGeometry(0.23, 0.23, 0.82, 12), gold);
    mesh(pack, new THREE.CylinderGeometry(0.12, 0.23, 0.35, 12), blue, 0, 0.55);
    mesh(pack, new THREE.CylinderGeometry(0.23, 0.17, 0.17, 12), joints, 0, -0.46);
    plate(pack, green, 0.16, 0.24, 0.09, 0, 0.05, -0.22);
    plate(pack, light, 0.086, 0.041, 0.026, 0, -0.10, -0.264);
    plate(pack, red, 0.30, 0.083, 0.068, 0, 0.26, -0.211);

    const exhaust = pivot(pack, 0, -0.54);
    const outer = mesh(exhaust, new THREE.ConeGeometry(0.17, 0.87, 10), plume, 0, -0.435);
    const core = mesh(exhaust, new THREE.ConeGeometry(0.1, 0.56, 10), light, 0, -0.28);
    outer.rotation.x = core.rotation.x = Math.PI;
    outer.castShadow = core.castShadow = false;
    exhaust.visible = false;
    return { side, shoulder, elbow, wrist, fingers, hip, knee, ankle, exhaust };
  });
  const pivots: THREE.Group[] = [];
  root.traverse(part=>{if (part instanceof THREE.Group) pivots.push(part);});
  for (const group of pivots) {
    batchRigidPieces(group,group.children.filter((part):part is THREE.Mesh => part instanceof THREE.Mesh));
  }


  let stride = 0;
  let gait = 0;
  function animate(dt: number, now: number, speed: number, grounded: boolean, thrust: boolean, rising: boolean, landing: number, gesture: number, gliding = false) {
    const blend = 1 - Math.exp(-dt * 14);
    const approach = (current: number, target: number) => THREE.MathUtils.lerp(current, target, blend);
    gait = approach(gait, grounded ? speed : 0);
    stride += dt * (5 + speed * 7) * gait;
    const bob = Math.abs(Math.sin(stride)) * gait * 0.065;
    suit.position.y = approach(suit.position.y, bob - landing * 0.17 + Math.sin(now * 3) * 0.014);
    suit.rotation.x = approach(suit.rotation.x, gliding ? 0.38 : thrust ? 0.23 : gait * 0.12 + landing * 0.3);
    head.rotation.x = approach(head.rotation.x, -suit.rotation.x * 0.55);
    for (const { side, shoulder, elbow, wrist, fingers, hip, knee, ankle, exhaust } of limbs) {
      const step = Math.sin(stride) * side * gait;
      const reach = side === Math.sign(gesture) ? Math.abs(gesture) : 0;
      shoulder.rotation.x = approach(shoulder.rotation.x, (grounded ? -step * 0.55 : thrust ? 0.46 : rising ? -0.42 : -0.24) - reach * 1.35);
      shoulder.rotation.z = approach(shoulder.rotation.z, side * (gliding ? 1.28 : thrust ? 0.59 : grounded ? 0.10 : 0.39));
      elbow.rotation.x = approach(elbow.rotation.x, thrust ? -0.38 : -0.2 - Math.abs(step) * 0.48 - reach * 0.34);
      wrist.rotation.x = approach(wrist.rotation.x, thrust ? 0.38 : reach * 0.2 - step * 0.15);
      fingers.rotation.x = approach(fingers.rotation.x, thrust || (!grounded && !rising) ? 0 : -0.5 - reach * 0.65 + Math.sin(now * 3) * 0.09);
      hip.rotation.x = approach(hip.rotation.x, grounded ? step * 0.6 - landing * 0.57 : thrust ? 0.16 + side * 0.17 : -0.48 + side * 0.16);
      knee.rotation.x = approach(knee.rotation.x, grounded ? Math.max(0, -step) * 0.82 + landing * 0.95 : thrust ? 0.42 : 0.84);
      ankle.rotation.x = approach(ankle.rotation.x, -hip.rotation.x - knee.rotation.x + (thrust ? 0.38 : 0));
      exhaust.visible = thrust;
      exhaust.scale.y = 1 + Math.sin(now * 49 + side) * 0.16;
    }
  }

  return { root, animate };
}
