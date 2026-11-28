import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const center = { x: 326, z: 0 };
const radiusX = 13.5, radiusZ = 8.5;
const surfaceY = 0.065;
const bridgeY = 0.43;
const deckHalfWidth = 1.46;
const shoreline = (angle: number) => 1 + 0.082 * Math.cos(angle * 3) + 0.052 * Math.sin(angle * 5);
type LakePoint = { x: number; z: number };
export const lavaBanks = {
  west: { x: center.x - 16.5, z: center.z },
  east: { x: center.x + 16.5, z: center.z },
} as const;

type LavaBank = keyof typeof lavaBanks;
export const nearestLavaBank = (x: number): LavaBank => x <= center.x ? 'west' : 'east';

export function lavaShoreReached(x: number): LavaBank | null {
  if (x <= lavaBanks.west.x) return 'west';
  if (x >= lavaBanks.east.x) return 'east';
  return null;
}

export function lavaCrossingTarget(position: LakePoint, beacon: LakePoint): LakePoint {
  const side = nearestLavaBank(position.x);
  const destination = nearestLavaBank(beacon.x);
  const bank = lavaBanks[side];
  const onBank = lavaShoreReached(position.x);
  if (onBank === destination) return beacon;
  if (lavaBridgeFloor(position.x, position.z) || (onBank && Math.abs(position.z) <= .8)) {
    return lavaBanks[destination];
  }
  // Approach the entrance from dry ground when coming from north or south of the lake.
  return onBank ? bank : { x: bank.x, z: position.z };
}

export function lavaAudibleDistance(x: number, z: number) {
  return Math.hypot(x-center.x, (z-center.z)*1.35);
}

export function lavaBridgeFloor(x: number, z: number) {
  return Math.abs(x - center.x) <= 16.1 && Math.abs(z - center.z) <= deckHalfWidth ? bridgeY : 0;
}

export function touchesLava(x: number, y: number, z: number) {
  if (y >= surfaceY + 0.035 || lavaBridgeFloor(x, z) > 0) return false;
  const u = (x - center.x) / radiusX, v = (z - center.z) / radiusZ;
  return Math.hypot(u, v) < shoreline(Math.atan2(v, u));
}

export function buildVolcanicLake() {
  const root = new THREE.Group();
  root.name = 'Lago de lava';
  const segments = 80, coords = [0, surfaceY, 0], indices: number[] = [];
  const uv = [0, 0];
  for (let i = 0; i < segments; i++) {
    const angle = i * Math.PI * 2 / segments, edge = shoreline(angle);
    coords.push(radiusX * Math.cos(angle) * edge, surfaceY, radiusZ * Math.sin(angle) * edge);
    uv.push(1, 0);
    indices.push(0, 1 + ((i + 1) % segments), 1 + i);
  }
  const surface = new THREE.BufferGeometry();
  surface.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  surface.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  surface.setIndex(indices);
  const time = { value: 0 };
  root.add(new THREE.Mesh(surface, new THREE.ShaderMaterial({
    uniforms: { uTime: time },
    vertexShader: `
      varying vec2 p;
      varying float edge;
      void main() {
        p = position.xz;
        edge = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float uTime;
      varying vec2 p;
      varying float edge;
      void main() {
        // Broad currents carry charcoal crust past persistent rivers of molten rock.
        vec2 q = p * vec2(.40,.63);
        q.x -= uTime*.22;
        q.y += .9*sin(q.x*.65 + uTime*.09);
        q.x += .52*sin(q.y*.86);
        float roll = sin(q.y*2.65 + .8*sin(q.x*.94));
        float plates = sin(q.x*2.15 + .8*roll) + .74*cos(q.y*2.87 - q.x*.39);
        float cracks = 1.-smoothstep(.045,.38,abs(plates));
        float river = 1.-smoothstep(.08,.57,abs(roll));
        float hot = max(cracks,river*.73);
        vec3 color = mix(vec3(.24,.024,.019),vec3(.94,.095,.008),.5+.5*sin(plates*2.2));
        color = mix(color,vec3(1.75,.30,.009),smoothstep(.10,.69,hot));
        color = mix(color,vec3(2.65,.92,.09),smoothstep(.66,.99,hot));
        float shoreGlow = smoothstep(.83,.95,edge)*(1.-smoothstep(.965,1.,edge));
        color += vec3(.71,.13,.006)*shoreGlow;
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })));

  // A continuous dark apron drops to ground level at the two approaches to the deck.
  const bankVertices: number[] = [], bankColors: number[] = [], bankIndices: number[] = [];
  const bankPaint = new THREE.Color();
  for (let i = 0; i < segments; i++) {
    const a = i * Math.PI * 2 / segments, edge = shoreline(a);
    const x = radiusX * Math.cos(a) * edge, z = radiusZ * Math.sin(a) * edge;
    const clear = THREE.MathUtils.smoothstep(Math.abs(z), 1.55, 3.65);
    const rough = 0.5 + 0.5 * Math.sin(i * 1.71 + Math.cos(i * 0.43));
    for (let band = 0; band < 3; band++) {
      const offset = band === 0 ? 0 : band === 1 ? .40 + rough*.34 : 1.40 + rough*.95;
      const y = band === 0 ? .062 : band === 1 ? .08 + clear*(.20+.24*rough) : .018;
      bankVertices.push(x + Math.cos(a)*offset,y,z + Math.sin(a)*offset);
      bankPaint.setHex([0x703e34,0x3c363e,0x65564f][band]).multiplyScalar(.84+.21*rough);
      bankColors.push(bankPaint.r,bankPaint.g,bankPaint.b);
    }
    const next = ((i+1)%segments)*3, here = i*3;
    for(let j=0;j<2;j++)bankIndices.push(here+j,next+j,here+j+1,next+j,next+j+1,here+j+1);
  }
  const bankGeo = new THREE.BufferGeometry();
  bankGeo.setAttribute('position',new THREE.Float32BufferAttribute(bankVertices,3));
  bankGeo.setAttribute('color',new THREE.Float32BufferAttribute(bankColors,3));
  bankGeo.setIndex(bankIndices); bankGeo.computeVertexNormals();
  const bank = new THREE.Mesh(bankGeo,new THREE.MeshLambertMaterial({vertexColors:true}));
  bank.receiveShadow=true;root.add(bank);

  const rock = new THREE.DodecahedronGeometry(1, 0);
  const basalt = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const rim = new THREE.InstancedMesh(rock, basalt, 68);
  const transform = new THREE.Object3D(), paint = new THREE.Color();
  for (let i = 0; i < rim.count; i++) {
    const angle = (i + .28*Math.sin(i*1.78)) * Math.PI * 2 / rim.count, edge = shoreline(angle) + 0.054 + .057*Math.sin(i*1.31)**2;
    const x = radiusX * Math.cos(angle) * edge, z = radiusZ * Math.sin(angle) * edge;
    const pass = Math.abs(z) < 2.4;
    const height = pass ? 0.10 : 0.18 + (i * 29 % 11) * 0.060;
    transform.position.set(x, 0.08, z);
    transform.scale.set(0.77 + (i % 5) * 0.12, height, 0.79 + (i % 3) * 0.14);
    transform.rotation.set(0.11 * (i % 3), i * 2.4, 0.16 * (i % 4 - 1));
    transform.updateMatrix();
    rim.setMatrixAt(i, transform.matrix);
    rim.setColorAt(i, paint.setHex([0x302e38, 0x483c42, 0x5b4543][i % 3]));
  }
  rim.receiveShadow = true;
  root.add(rim);

  const slab = new RoundedBoxGeometry(1, 1, 1, 1, 0.10);
  const deck = new THREE.InstancedMesh(slab, basalt, 16);
  const edgeLights = new THREE.InstancedMesh(slab, new THREE.MeshBasicMaterial({ color: 0x8af5e0 }), 32);
  for (let i = 0; i < deck.count; i++) {
    const x = -15.1 + i * 2.02;
    transform.position.set(x, bridgeY - 0.20, 0);
    transform.rotation.set(0, 0, 0);
    transform.scale.set(2.04, 0.40, deckHalfWidth * 2);
    transform.updateMatrix();
    deck.setMatrixAt(i, transform.matrix);
    deck.setColorAt(i, paint.setHex(i % 2 ? 0x5a6470 : 0x66737b));
    for(let side=0;side<2;side++) {
      transform.position.set(x, bridgeY+.012, side===0 ? -1.28 : 1.28);
      transform.scale.set(i===0 || i===15 ? 1.63 : .91, .055, .105);
      transform.updateMatrix();
      edgeLights.setMatrixAt(i*2+side, transform.matrix);
    }
  }
  deck.receiveShadow = true;
  root.add(deck, edgeLights);
  root.position.set(center.x, 0, center.z);
  root.visible = false;
  return {
    root,
    update(x: number, z: number, seconds: number) {
      root.visible = Math.abs(x - center.x) < 113 && Math.abs(z - center.z) < 113;
      if (root.visible) time.value = seconds;
    },
  };
}
