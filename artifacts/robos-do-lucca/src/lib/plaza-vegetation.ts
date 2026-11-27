import * as THREE from 'three';

export function grassSurface() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.MeshLambertMaterial({ color: 0x6b984c });

  const image = ctx.createImageData(256, 256);
  let seed = 47;
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const mottling = Math.sin(x * Math.PI / 32) * Math.sin(y * Math.PI / 64);
      const value = seed / 2 ** 32 * 32 + mottling * 10;
      image.data.set([85 + value, 120 + value, 55 + value * 0.72, 255], (y * 256 + x) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(7, 7);
  texture.anisotropy = 4;
  return new THREE.MeshLambertMaterial({ map: texture });
}

export function palmFrondGeometry() {
  const points: number[] = [];
  const colors: number[] = [];
  const ridge = (t: number) => new THREE.Vector3(2.65 * t, 1.0 * Math.sin(t * Math.PI) - 0.83 * t * t, 0);
  function triangle(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, tint: number) {
    for (const point of [a, b, c]) {
      points.push(point.x, point.y, point.z);
      colors.push(tint, tint, tint);
    }
  }
  for (let n = 0; n < 12; n++) {
    const t = n / 12;
    const start = ridge(t), end = ridge((n + 1) / 12);
    const span = 0.57 * Math.sin(Math.PI * (0.12 + 0.84 * t));
    for (const side of [-1, 1]) {
      const tip = ridge(Math.min(1.04, t + 0.19));
      tip.z = side * span;
      tip.y -= 0.32 * span;
      const fold = start.clone().lerp(tip, 0.47);
      fold.y += 0.035;
      triangle(start, end, fold, 0.80);
      triangle(end, tip, fold, 0.96);
      triangle(tip, start, fold, 0.71);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function canopyGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1, 2);
  const positions = geometry.getAttribute('position');
  const colors: number[] = [];
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const lobes = Math.sin(x * 8 + z * 7) * Math.cos(y * 7 - z * 5);
    const t = (lobes + 1) / 2;
    const radius = 0.91 + 0.17 * t + 0.045 * Math.cos(z * 19 + y * 12);
    positions.setXYZ(i, x * radius, y * radius, z * radius);
    colors.push(0.62 + t * 0.35, 0.75 + t * 0.24, 0.65 + t * 0.25);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

// A single instance per tuft. Build the blades in local space so their silhouettes
// remain visible from the walking camera, without using transparent textures.
export function grassTuftGeometry() {
  const positions: number[] = [], colors: number[] = [];
  for (let i = 0; i < 7; i++) {
    const angle = i * 2.39996, height = 0.15 + (i * 11 % 7) * 0.032;
    const dx = Math.cos(angle), dz = Math.sin(angle);
    const x = dx * 0.048, z = dz * 0.048, halfWidth = 0.018;
    positions.push(x - dz * halfWidth, 0, z + dx * halfWidth,
      x + dz * halfWidth, 0, z - dx * halfWidth,
      x + dx * height * 0.49, height, z + dz * height * 0.49);
    colors.push(0.26, 0.37, 0.14, 0.38, 0.51, 0.19, 0.80, 0.92, 0.46);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
