import * as THREE from 'three';

const REGION_SIZE = 300;
const EDGE = 450;
const GRID = 5;
const GROUND_COLORS = [0x98bb8a,0xb0b485,0x9b99ae,0x86b886,0x94c697,0xc28d70,0xaaad83,0xadaf72,0x89b5ba];
const ACCENTS = [0x9fd7bc,0xffcc67,0xb3a4ee,0x91d8a2,0x7ee2d8,0xff9054,0xf2be8f,0xc6e67f,0x84dfff];

type Solid = { x:number; z:number; radius:number; bottom:number; top:number };
type Zone = { group:THREE.Group; solids:Solid[]; terrain:THREE.BufferGeometry };
const regionAxis = (p:number) => Math.max(0,Math.min(2,Math.floor((p+EDGE)/REGION_SIZE)));
const regionCenter = (i:number) => (i-1)*REGION_SIZE;
const towerRoadX = (z:number) => {
  const points = [[-300,0],[-235,0],[-190,-12],[-150,-6],[-110,12],[-70,14],[-35,6],[-15,4],[-8,4.9],[-4,6],[0,5]];
  for (let i=1;i<points.length;i++) {
    const [az,ax]=points[i-1], [bz,bx]=points[i];
    if (z<=bz) return THREE.MathUtils.lerp(ax,bx,THREE.MathUtils.clamp((z-az)/(bz-az),0,1));
  }
  return 5;
};

// Grid heights and collision share the very same triangles, including their diagonal.
function vertexHeight(x:number,z:number) {
  const shoulder = THREE.MathUtils.clamp(1-(Math.abs(x-10)-12)/30,0,1);
  const rise = THREE.MathUtils.clamp((-z-55)/40,0,1);
  const descent = THREE.MathUtils.clamp((z+135)/23,0,1);
  return shoulder * Math.min(rise,descent) * 11;
}
function floor(x:number,z:number) {
  const x0=Math.floor(x/GRID)*GRID,z0=Math.floor(z/GRID)*GRID;
  const u=(x-x0)/GRID,v=(z-z0)/GRID;
  const a=vertexHeight(x0,z0),b=vertexHeight(x0+GRID,z0);
  const c=vertexHeight(x0,z0+GRID),d=vertexHeight(x0+GRID,z0+GRID);
  return u+v<=1 ? a+(b-a)*u+(c-a)*v : d+(c-d)*(1-u)+(b-d)*(1-v);
}

export function buildAdventureWorld() {
  const root = new THREE.Group();
  root.name='Continente';
  const solids:Solid[]=[];
  const loaded = new Map<number,Zone>();
  const coordinates = Array.from({length:9},(_,i)=>({x:regionCenter(i%3),z:regionCenter(Math.floor(i/3))}));
  const shapes = {
    box:new THREE.BoxGeometry(1,1,1), drum:new THREE.CylinderGeometry(1,1,1,24),
    roof:new THREE.ConeGeometry(1,1,8), leaf:new THREE.IcosahedronGeometry(1,0),
    ring:new THREE.TorusGeometry(1,0.065,5,32), rock:new THREE.DodecahedronGeometry(1,0),
  };
  type Shape=keyof typeof shapes;
  const matte = new THREE.MeshLambertMaterial({color:0xffffff});
  const glow = new THREE.MeshBasicMaterial({color:0xffffff});
  const terrainMaterial = new THREE.MeshLambertMaterial({vertexColors:true});
  const matrix = new THREE.Object3D();
  const color = new THREE.Color();

  // Instance by shape and lighting so each populated zone adds a small fixed number of draws.
  function painter(group:THREE.Group) {
    const batches=new Map<string,{shape:Shape; light:boolean; matrices:THREE.Matrix4[]; colors:number[]}>();
    function add(shape:Shape,tint:number,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0,light=false) {
      const key=shape+light;
      let batch=batches.get(key);
      if (!batch) {batch={shape,light,matrices:[],colors:[]};batches.set(key,batch);}
      matrix.position.set(x,y,z);matrix.rotation.set(rx,ry,rz);matrix.scale.set(w,h,d);matrix.updateMatrix();
      batch.matrices.push(matrix.matrix.clone());
      batch.colors.push(tint);
    }
    function finish() {
      for (const {shape,light,matrices,colors} of batches.values()) {
        const mesh=new THREE.InstancedMesh(shapes[shape],light?glow:matte,matrices.length);
        matrices.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(colors[i]));});
        mesh.computeBoundingSphere();mesh.receiveShadow=!light;group.add(mesh);
      }
    }
    return {add,finish};
  }

  // Silhouettes cost a handful of instanced draws and remain visible across unloaded regions.
  const horizon=painter(root);
  for (let id=0;id<9;id++) {
    const {x,z}=coordinates[id], accent=ACCENTS[id];
    const at=z-32;
    if(id===4) continue;
    if(id===1) {
      // Octagonal clock tower with a double-sided dial. Its entrance faces the road from Lumi.
      horizon.add('drum',0x485177,x,4,at,11,8,11);
      horizon.add('drum',0x77699b,x,26,at,7.5,36,7.5);
      for(const y of [9,18,32,43]) horizon.add('drum',accent,x,y,at,8.4,1.25,8.4);
      horizon.add('drum',0x534d77,x,49,at,9.3,12,9.3);
      horizon.add('roof',0x524576,x,62,at,11,15,11);
      horizon.add('leaf',accent,x,71.6,at,1.9,3.4,1.9,0,0,0,true);
      for(const side of [-1,1]) {
        const faceZ=at+side*9.35;
        horizon.add('drum',accent,x,49,faceZ,5.9,0.65,5.9,Math.PI/2);
        horizon.add('drum',0x253b57,x,49,faceZ+side*0.38,5.35,0.12,5.35,Math.PI/2);
        for(let n=0;n<12;n++) {
          const angle=n*Math.PI/6;
          horizon.add('box',accent,x+Math.sin(angle)*4.5,49+Math.cos(angle)*4.5,faceZ+side*0.53,0.28,0.8,0.15,0,0,-angle,true);
        }
        horizon.add('box',0xffffbf,x-0.68,50.2,faceZ+side*0.62,0.48,3.1,0.18,0,0,0.52,true);
        horizon.add('box',0xffffbf,x+1.55,50,faceZ+side*0.67,0.36,4,0.18,0,0,-1,true);
      }
    } else if(id===5) {
      horizon.add('roof',0x80494b,x,18,at,24,36,24);
      horizon.add('roof',accent,x,33,at,6.2,9,6.2);
    } else if(id===8) {
      horizon.add('drum',0xe1f0e1,x,19,at,5,38,5);
      horizon.add('roof',accent,x,43,at,5,10,5);
      for(const side of [-1,1]) horizon.add('roof',0x4383a0,x+side*5,6,at,3,12,3);
    } else if(id===2) {
      for(const side of [-1,1]) {
        horizon.add('drum',0x57536e,x+side*10,15,at,5,30,5);
        horizon.add('roof',accent,x+side*10,34,at,6,8,6);
      }
      horizon.add('box',0x686383,x,9,at,18,18,8);
    } else {
      for(const s of [-1,0,1]) {
        const h=s===0?32:20;
        horizon.add('rock',accent,x+s*7,h/2,at+Math.abs(s)*4,5,h/2,5);
      }
    }
  }
  // An unbroken distant landmass hides unloaded terrain seams at the edge of the view.
  horizon.add('box',0x8bad8a,0,-0.48,0,900,0.7,900);
  horizon.finish();

  function load(id:number):Zone {
    const group=new THREE.Group();
    const local:Solid[]=[];
    const {x:cx,z:cz}=coordinates[id];
    const p=painter(group);
    const body=(x:number,z:number,radius:number,bottom:number,top:number)=>local.push({x,z,radius,bottom,top});
    const aroundRamp = id===4;
    const divisions=aroundRamp?60:2, grid=REGION_SIZE/divisions;
    const coords=[],colors=[],indices=[];
    for(let j=0;j<=divisions;j++) for(let i=0;i<=divisions;i++) {
      const x=cx-150+i*grid,z=cz-150+j*grid;
      coords.push(x,vertexHeight(x,z)-0.006,z);
      color.setHex(GROUND_COLORS[id]).multiplyScalar(0.96+0.035*Math.cos(x*0.045)*Math.sin(z*0.042));
      colors.push(color.r,color.g,color.b);
      if(i<divisions&&j<divisions) {const a=j*(divisions+1)+i;indices.push(a,a+divisions+1,a+1,a+1,a+divisions+1,a+divisions+2);}
    }
    const terrain=new THREE.BufferGeometry();
    terrain.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    terrain.setIndex(indices);terrain.computeVertexNormals();
    const ground=new THREE.Mesh(terrain,terrainMaterial);ground.receiveShadow=true;group.add(ground);
    const accent=ACCENTS[id];
    const route=(id===1||id===4);
    const px=id===4?5:cx;
    const padY=floor(px,cz);
    p.add('drum',0x224c60,px,padY+0.018,cz,2.2,0.035,2.2);
    p.add('ring',accent,px,padY+0.22,cz,1.68,1.68,1.68,Math.PI/2,0,0,true);
    // Mark both main axes. The north road has a chain of luminous chevrons so a child can follow it.
    for(let t=-142;t<=142;t+=12) {
      const z=cz+t;
      const x=route&&z<=0&&z>=-300?towerRoadX(z):cx;
      if(Math.abs(t)>7) {
        p.add('box',0x5c8483,x,floor(x,z)+0.05,z,2.5,0.09,1.3);
        if(id!==4||Math.abs(t)>18) p.add('box',0x68928d,cx+t,floor(cx+t,cz)+0.025,cz,1.3,0.05,2.5);
      }
    }
    if(route) {
      // Slice the ramp at mesh grid crossings, placing indicators tangent to the walkable surface.
      const from=id===4?-150:-300, to=id===4?0:-150;
      for(let z=from+2;z<to;z+=5) {
        const x=towerRoadX(z), y=floor(x,z);
        const tilt=-Math.atan2(floor(x,z+0.25)-floor(x,z-0.25),0.5);
        for(const side of [-1,1]) p.add('box',0xffdc71,x+side*0.55,y+0.12,z,0.23,0.12,1.65,tilt,side*0.75,0,true);
      }
      // The jump-off overlooks the descending side of the ridge; an easy path runs beside it.
      if(id===4) for(let i=0;i<3;i++) {
        const x=19+i*3,z=-105-i*3,base=floor(x,z),height=0.8+i*0.65;
        p.add('drum',0x435f73,x,base+height/2,z,1.8,height,1.8);
        p.add('drum',accent,x,base+height-0.08,z,1.81,0.16,1.81);
        body(x,z,1.8,base,base+height);
      }
    }
    const landmarkZ=cz-32;
    if(id===1) {
      body(cx,landmarkZ,11,0,8);
      body(cx,landmarkZ,8.4,8,43);
      body(cx,landmarkZ,10.4,43,55);
      body(cx,landmarkZ,9.8,55,72);
    } else if(id===8 || id===5) body(cx,landmarkZ,id===5?24:7,0,id===5?37.5:48);
    else if(id===2) {
      body(cx,landmarkZ,10,0,18);
      for(const side of [-1,1])body(cx+side*10,landmarkZ,5.5,0,38);
    } else if(id!==4) for(const s of [-1,0,1])body(cx+s*7,landmarkZ+Math.abs(s)*4,5,0,s===0?32:20);
    for(let k=0;k<32;k++) {
      const x=cx+(k*71+id*31)%263-131,z=cz+(k*97+id*13)%263-131;
      if(Math.abs(x-cx)<15||Math.abs(z-cz)<10||Math.abs(x-towerRoadX(z))<8||
         (id===4 && Math.hypot(x,z)<58))continue;
      const y=floor(x,z),s=0.8+(k%5)*0.18;
      if(id===3||id===4||id===0) {
        p.add('drum',0x654e47,x,y+2*s,z,0.66*s,4*s,0.66*s);
        p.add('leaf',k%2?0x49866a:0x57997b,x,y+5.5*s,z,3*s,3.2*s,3*s);
        body(x,z,0.66*s,y,y+3.9*s);
        body(x,z,2.7*s,y+3.9*s,y+8.5*s);
      } else {
        p.add('rock',k%2?accent:0x77978d,x,y+2.4*s,z,1.5*s,3*s,1.5*s,0,k,0);
        body(x,z,1.38*s,y,y+5*s);
      }
    }
    p.finish();root.add(group);
    return {group,terrain,solids:local};
  }
  function unload(id:number,zone:Zone) {
    root.remove(zone.group);
    zone.group.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose();});
    zone.terrain.dispose();loaded.delete(id);
  }
  let lastX=Infinity,lastZ=Infinity,lastId=-1;
  function update(x:number,z:number) {
    const id=regionAxis(x)+3*regionAxis(z);
    if(id===lastId&&Math.abs(x-lastX)<5&&Math.abs(z-lastZ)<5)return;
    lastX=x;lastZ=z;lastId=id;
    const neighbors:{id:number;dist:number}[]=[];
    for(let i=0;i<9;i++){
      if(i===id)continue;
      const c=coordinates[i];
      const dist=Math.hypot(Math.max(0,Math.abs(x-c.x)-150),Math.max(0,Math.abs(z-c.z)-150));
      if(dist<62)neighbors.push({id:i,dist});
    }
    neighbors.sort((a,b)=>a.dist-b.dist||a.id-b.id);
    const keep=[id,...neighbors.slice(0,2).map(n=>n.id)];
    let changed=false;
    for(const [i,zone] of loaded) if(!keep.includes(i)){unload(i,zone);changed=true;}
    for(const i of keep) if(!loaded.has(i)){loaded.set(i,load(i));changed=true;}
    if(changed) {solids.length=0;for(const zone of loaded.values())solids.push(...zone.solids);}
  }
  function dispose() {
    for(const [id,zone] of loaded)unload(id,zone);
    root.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose();});
    Object.values(shapes).forEach(g=>g.dispose());matte.dispose();glow.dispose();terrainMaterial.dispose();
    solids.length=0;root.clear();
  }
  update(0,0);
  return {root,update,dispose,floor,solids};
}
