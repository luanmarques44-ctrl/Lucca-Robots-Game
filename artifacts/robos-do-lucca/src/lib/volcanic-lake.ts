import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const center = { x: 326, z: 0 };
const radiusX = 13.5, radiusZ = 8.5;
const surfaceY = 0.065;
const bridgeY = 0.43;
const deckHalfWidth = 1.46;
const shoreline = (angle: number) => 1 + 0.082 * Math.cos(angle * 3) + 0.052 * Math.sin(angle * 5);
export const lavaShore = { x: center.x - 16.5, z: center.z };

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
        vec2 q = p * vec2(.85,1.46);
        float a = sin(q.x*.68+q.y*.72+uTime*.54 + sin(q.y*.61-uTime*.29));
        float b = sin(q.y*1.13-q.x*.78-uTime*.61 + .8*sin(q.x*.96+uTime*.39));
        float c = sin(q.x*1.55+q.y*.74 + a*.95 + b*.57 - uTime*.31);
        float seams = 1.-smoothstep(.035,.26,abs(.55*a+.45*b+.20*c));
        vec3 color = mix(vec3(.48,.043,.009),vec3(1.35,.21,.012),.55+.33*c);
        color = mix(color,vec3(2.65,.91,.035),seams*(.47+.25*b));
        color += vec3(1.50,.28,.014)*smoothstep(.82,.985,edge)*(.67+.23*a);
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })));

  const rock = new THREE.DodecahedronGeometry(1, 0);
  const basalt = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const rim = new THREE.InstancedMesh(rock, basalt, 68);
  const transform = new THREE.Object3D(), paint = new THREE.Color();
  for (let i = 0; i < rim.count; i++) {
    const angle = i * Math.PI * 2 / rim.count, edge = shoreline(angle) + 0.067;
    const x = radiusX * Math.cos(angle) * edge, z = radiusZ * Math.sin(angle) * edge;
    const pass = Math.abs(z) < 2.4;
    const height = pass ? 0.20 : 0.30 + (i * 29 % 11) * 0.055;
    transform.position.set(x, 0.08, z);
    transform.scale.set(0.77 + (i % 5) * 0.12, height, 0.79 + (i % 3) * 0.14);
    transform.rotation.set(0.11 * (i % 3), i * 2.4, 0.16 * (i % 4 - 1));
    transform.updateMatrix();
    rim.setMatrixAt(i, transform.matrix);
    rim.setColorAt(i, paint.setHex([0x403640, 0x54404a, 0x645059][i % 3]));
  }
  rim.receiveShadow = true;
  root.add(rim);

  const slab = new RoundedBoxGeometry(1, 1, 1, 1, 0.10);
  const deck = new THREE.InstancedMesh(slab, basalt, 16);
  const edgeLights = new THREE.InstancedMesh(slab, new THREE.MeshBasicMaterial({ color: 0xffc978 }), 16);
  for (let i = 0; i < deck.count; i++) {
    const x = -15.1 + i * 2.02;
    transform.position.set(x, bridgeY - 0.20, 0);
    transform.rotation.set(0, 0, 0);
    transform.scale.set(2.04, 0.40, deckHalfWidth * 2);
    transform.updateMatrix();
    deck.setMatrixAt(i, transform.matrix);
    deck.setColorAt(i, paint.setHex(i % 2 ? 0x454653 : 0x62616a));
    transform.position.set(x, bridgeY, i % 2 ? 1.28 : -1.28);
    transform.scale.set(0.75, 0.055, 0.11);
    transform.updateMatrix();
    edgeLights.setMatrixAt(i, transform.matrix);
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
