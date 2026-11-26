import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type PaintedMesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial | THREE.MeshPhongMaterial | THREE.MeshLambertMaterial | THREE.MeshBasicMaterial>;

// Bake rigid pieces into the coordinate system of their shared pivot. Colors live on the
// vertices so differently painted panels can move together in one draw call.
export function batchRigidPieces(root:THREE.Object3D, candidates:THREE.Mesh[]) {
  root.updateWorldMatrix(true,true);
  const inverse = root.matrixWorld.clone().invert();
  const groups = new Map<string,PaintedMesh[]>();
  for (const mesh of candidates) {
    const mat = mesh.material;
    if (!(mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhongMaterial ||
          mat instanceof THREE.MeshLambertMaterial || mat instanceof THREE.MeshBasicMaterial) ||
          mat.transparent || mat.map || mat.vertexColors) continue;
    const surface = mat instanceof THREE.MeshStandardMaterial ? [mat.roughness,mat.metalness] :
      mat instanceof THREE.MeshPhongMaterial ? [mat.shininess,mat.specular.getHex()] : [];
    const glow = mat instanceof THREE.MeshBasicMaterial ? [] : [mat.emissive.getHex(),mat.emissiveIntensity];
    const key = [mat.type, mat.side, mat.toneMapped,...surface,...glow,mesh.castShadow,mesh.receiveShadow].join('/');
    const set = groups.get(key) ?? [];
    set.push(mesh as PaintedMesh);
    groups.set(key,set);
  }
  for (const meshes of groups.values()) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map(mesh=>{
      const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      for (const name of Object.keys(geometry.attributes)) if (name!=='position' && name!=='normal') geometry.deleteAttribute(name);
      geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld));
      const {r,g,b} = mesh.material.color;
      const colors = new Float32Array(geometry.getAttribute('position').count * 3);
      for (let i=0;i<colors.length;i+=3) { colors[i]=r;colors[i+1]=g;colors[i+2]=b; }
      geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
      return geometry;
    });
    const geometry = mergeGeometries(geometries);
    for (const part of geometries) part.dispose();
    if (!geometry) continue;
    const first = meshes[0], material = first.material.clone();
    material.color.setHex(0xffffff);
    material.vertexColors = true;
    const batch = new THREE.Mesh(geometry,material);
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    for (const mesh of meshes) mesh.removeFromParent();
    root.add(batch);
  }
}
