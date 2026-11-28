import * as THREE from 'three';
import { towerRoadX } from './exploration';

export const towerTrailWidth = (z:number) => {
  const ramp = Math.max(0, Math.min(1, (-z-46)/21));
  return 2.08+0.69*ramp+0.15*Math.sin(z*.052)*ramp;
};

export function onTowerTrail(x:number,z:number) {
  return z>=-300 && z<=-45.5 && Math.abs(x-towerRoadX(z))<=towerTrailWidth(z);
}

function surfaceTexture(stone:boolean) {
  const size=128, pixels=new Uint8Array(size*size*4);
  let seed=67281;
  const random=()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/2**32;
  };
  function grain(cells:number) {
    const samples=Array.from({length:cells*cells},random);
    const at=(x:number,y:number)=>samples[(y%cells)*cells+x%cells];
    return (u:number,v:number)=>{
      const x=u*cells,y=v*cells, left=Math.floor(x),top=Math.floor(y);
      const dx=x-left,dy=y-top;
      const wx=dx*dx*(3-2*dx),wy=dy*dy*(3-2*dy);
      return THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(at(left,top),at(left+1,top),wx),
        THREE.MathUtils.lerp(at(left,top+1),at(left+1,top+1),wx),wy,
      );
    };
  }
  const broad=grain(5), fine=grain(17);
  for(let y=0;y<size;y++) {
    for(let x=0;x<size;x++) {
      const u=x/size,v=y/size;
      const texture=stone
        ? 185+27*broad(u,v)+24*fine(u,v)+17*random()
        : 159+48*broad(u,v)+26*fine(u,v)+24*random();
      const index=(y*size+x)*4;
      pixels[index]=texture;pixels[index+1]=texture;pixels[index+2]=texture;pixels[index+3]=255;
    }
  }
  const tile=new THREE.DataTexture(pixels,size,size);
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
  tile.minFilter=THREE.LinearMipmapLinearFilter;
  tile.magFilter=THREE.LinearFilter;
  tile.generateMipmaps=true;
  tile.anisotropy=2;
  tile.needsUpdate=true;
  return tile;
}

export function createTrailMaterials() {
  const stone=surfaceTexture(true), grass=surfaceTexture(false);
  const paving=new THREE.MeshLambertMaterial({map:stone,vertexColors:true});
  const lawn=new THREE.MeshLambertMaterial({map:grass,vertexColors:true});
  return {paving,lawn,dispose(){paving.dispose();lawn.dispose();stone.dispose();grass.dispose();}};
}

export function buildTowerTrail(from:number,to:number,ground:(x:number,z:number)=>number) {
  const count=Math.ceil((to-from)/.72);
  const cross=[-1,-.90,-.52,0,.52,.90,1];
  const palette=[0x7d7b62,0xc0a87c,0xd3c49c,0xdbcca6,0xd3c49c,0xc0a87c,0x7d7b62]
    .map(value=>new THREE.Color(value));
  const positions:number[]=[], colors:number[]=[], uv:number[]=[], triangles:number[]=[];
  for(let i=0;i<=count;i++) {
    const z=THREE.MathUtils.lerp(from,to,i/count);
    const width=towerTrailWidth(z), center=towerRoadX(z);
    const tint=.95+.040*Math.cos(z*.37+Math.sin(z*.079)*2)+.014*Math.sin(z*2.6);
    for(let lane=0;lane<cross.length;lane++) {
      const x=center+cross[lane]*width;
      positions.push(x,ground(x,z)+.061,z);
      uv.push(x*.51,z*.51);
      const paint=palette[lane];
      colors.push(paint.r*tint,paint.g*tint,paint.b*tint);
      if(i>=count || lane===cross.length-1) continue;
      const a=i*cross.length+lane, b=a+cross.length;
      triangles.push(a,b,a+1,a+1,b,b+1);
    }
  }
  const mesh=new THREE.BufferGeometry();
  mesh.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  mesh.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  mesh.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  mesh.setIndex(triangles);
  mesh.computeVertexNormals();
  return mesh;
}
