import * as THREE from 'three';

/** A shallow sculpted face, from the jaw up to the brow. The middle of each row can project independently. */
export function maskSurface(rows:readonly (readonly [y:number,width:number,center:number])[]) {
  const points:number[]=[], indices:number[]=[];
  const columns=10;
  rows.forEach(([y,width,center],row)=>{
    for(let column=0;column<=columns;column++){
      const u=column/columns*2-1;
      points.push(u*width,y,center-.11*Math.pow(Math.abs(u),1.55));
      if(row<rows.length-1&&column<columns){
        const a=row*(columns+1)+column;
        indices.push(a,a+1,a+columns+1,a+1,a+columns+2,a+columns+1);
      }
    }
  });
  const mesh=new THREE.BufferGeometry();
  mesh.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  mesh.setIndex(indices);
  mesh.computeVertexNormals();
  return mesh;
}

export function eyeAperture(width:number,height:number,sharpness:number){
  const shape=new THREE.Shape();
  shape.moveTo(-width/2,height*.26);
  shape.quadraticCurveTo(width*.02,height*.69,width/2,height*.41*sharpness);
  shape.quadraticCurveTo(width*.49,-height*.46,width*.06,-height*.49);
  shape.quadraticCurveTo(-width*.31,-height*.48,-width/2,height*.26);
  return new THREE.ShapeGeometry(shape,12);
}

export function glassLens(width:number,height:number) {
  const geo = new THREE.SphereGeometry(1,32,18,Math.PI*.07,Math.PI*.86,Math.PI*.12,Math.PI*.76);
  geo.scale(width,height,.16);
  return geo;
}
