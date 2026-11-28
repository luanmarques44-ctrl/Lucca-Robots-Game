import * as THREE from 'three';
import { towerRoadX } from './exploration';
import {canopyGeometry} from './plaza-vegetation';
import {buildTowerTrail,createTrailMaterials,towerTrailWidth} from './tower-trail';

const REGION_SIZE = 300;
const EDGE = 450;
const GRID = 5;
const GROUND_COLORS = [0x98b9b6,0xa6ad73,0x9989a7,0x619781,0x94c697,0x9c6c59,0xcfb482,0xb5a36f,0x76a9bb];
const ACCENTS = [0x9fd7bc,0xffcc67,0xb3a4ee,0x91d8a2,0x7ee2d8,0xff9054,0xf2be8f,0xc6e67f,0x84dfff];

type Solid = { x:number; z:number; radius:number; bottom:number; top:number };
type Zone = { group:THREE.Group; solids:Solid[]; terrain:THREE.BufferGeometry; trail?:THREE.BufferGeometry };
const regionAxis = (p:number) => Math.max(0,Math.min(2,Math.floor((p+EDGE)/REGION_SIZE)));
const regionCenter = (i:number) => (i-1)*REGION_SIZE;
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

// A palm leaf is a cambered midrib with individual tapered leaflets. One small mesh
// is instanced throughout the district; its silhouette reads clearly against the sky.
function palmFrond() {
  const points:number[]=[];
  const colors:number[]=[];
  const ridge=(t:number)=>new THREE.Vector3(t,0.30*Math.sin(t*Math.PI)-0.19*t*t,0);
  function triangle(a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3,shade:number) {
    for(const v of [a,b,c]) {points.push(v.x,v.y,v.z); colors.push(shade,shade,shade);}
  }
  for(let i=0;i<8;i++) {
    const t=i/8,n=(i+1)/8,a=ridge(t),b=ridge(n);
    const span=0.23*Math.sin(Math.PI*(t*0.88+0.065));
    for(const side of [-1,1]) {
      const tip=new THREE.Vector3(t+0.18,a.y-span*0.5,side*span);
      const joint=new THREE.Vector3(t+0.035,a.y-0.018,side*0.032);
      triangle(a,joint,b,0.92);
      triangle(joint,tip,b,side===1?0.86:0.99);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return geo;
}

export function buildAdventureWorld() {
  const root = new THREE.Group();
  root.name='Continente';
  const solids:Solid[]=[];
  const loaded = new Map<number,Zone>();
  const coordinates = Array.from({length:9},(_,i)=>({x:regionCenter(i%3),z:regionCenter(Math.floor(i/3))}));
  const shapes = {
    box:new THREE.BoxGeometry(1,1,1), drum:new THREE.CylinderGeometry(1,1,1,24),
    dome:new THREE.SphereGeometry(1,18,6,0,Math.PI*2,0,Math.PI/2),
    arch:new THREE.TorusGeometry(1,0.115,6,16,Math.PI),
    rib:new THREE.TorusGeometry(1,0.019,4,16,Math.PI),frond:palmFrond(),
    roof:new THREE.ConeGeometry(1,1,8), leaf:new THREE.IcosahedronGeometry(1,0), crown:canopyGeometry(),
    ring:new THREE.TorusGeometry(1,0.065,5,32), rock:new THREE.DodecahedronGeometry(1,0),
  };
  type Shape=keyof typeof shapes;
  const matte = new THREE.MeshLambertMaterial({color:0xffffff});
  const glow = new THREE.MeshBasicMaterial({color:0xffffff});
  // Opaque glazing with a baked sky reflection keeps intersecting domes free from alpha sorting.
  const normals=shapes.dome.getAttribute('normal');
  const reflections=new Float32Array(normals.count*3);
  for(let i=0;i<normals.count;i++) {
    const ny=normals.getY(i),curve=Math.atan2(normals.getZ(i),normals.getX(i));
    const strip=Math.pow(Math.max(0,Math.cos(curve*3-0.5)),7);
    const sky=0.60+ny*0.31+strip*0.24;
    reflections.set([sky*0.90,sky,0.86+0.14*ny],i*3);
  }
  shapes.dome.setAttribute('color',new THREE.BufferAttribute(reflections,3));
  const glazing = new THREE.MeshPhongMaterial({color:0xffffff,vertexColors:true,shininess:78,specular:0x9acbe0});
  const foliage = new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  const trees = new THREE.MeshLambertMaterial({vertexColors:true});
  const trailMaterials=createTrailMaterials();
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
        const surface = light ? glow : shape==='frond' ? foliage : shape==='crown' ? trees : shape==='dome' ? glazing : matte;
        const mesh=new THREE.InstancedMesh(shapes[shape],surface,matrices.length);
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
      horizon.add('drum',0xe4d8b8,x,26,at,7.5,36,7.5);
      // Long glazed recesses and stone piers pick out the octagonal shaft at distance.
      for(let i=0;i<8;i++) {
        const a=i*Math.PI/4;
        horizon.add('box',0x537e91,x+7.27*Math.sin(a),26,at+7.27*Math.cos(a),2.35,28,0.55,0,a);
        horizon.add('box',0xf6dfac,x+7.6*Math.sin(a+0.25),26,at+7.6*Math.cos(a+0.25),0.6,30,0.5,0,a+0.25);
      }
      for(const y of [9,18,32,43]) horizon.add('drum',accent,x,y,at,8.4,1.25,8.4);
      horizon.add('drum',0x534d77,x,49,at,9.3,12,9.3);
      horizon.add('drum',0xeddbb9,x,55.2,at,10.2,1.8,10.2);
      horizon.add('dome',0x609ec0,x,55.9,at,8.7,10.7,8.7);
      for(let i=0;i<4;i++) {
        horizon.add('rib',0xe5bc68,x,55.9,at,8.71,10.73,2.4,0,i*Math.PI/4);
      }
      horizon.add('roof',0xd7ae64,x,68.2,at,2.3,4.9,2.3);
      horizon.add('leaf',accent,x,71.6,at,1.9,3.4,1.9,0,0,0,true);
      for(const side of [-1,1]) {
        const faceZ=at+side*9.35;
        horizon.add('drum',accent,x,49,faceZ,5.9,0.65,5.9,Math.PI/2);
        horizon.add('drum',0x253b57,x,49,faceZ+side*0.38,5.35,0.12,5.35,Math.PI/2);
        for(let n=0;n<12;n++) {
          const angle=n*Math.PI/6;
          horizon.add('box',accent,x+Math.sin(angle)*4.5,49+Math.cos(angle)*4.5,faceZ+side*0.53,0.28,0.8,0.15,0,0,-angle,true);
        }
        horizon.add('drum',0xfcdf91,x,49,faceZ+side*0.95,0.53,0.3,0.53,Math.PI/2);
      }
    } else if(id===5) {
      horizon.add('roof',0x604551,x,17,at,24,34,24);
      horizon.add('drum',0x583450,x,27,at,8,4,8);
      horizon.add('drum',0xff701e,x,29.2,at,6,0.55,6,0,0,0,true);
      for(const side of [-1,1]) {
        horizon.add('box',0xff9b29,x+side*6,13,at+7,0.72,24,0.74,side*0.34,0,side*0.32,true);
        horizon.add('rock',0xa7574c,x+side*12,4.1,at+10,4,4,4,0,side,0);
      }
    } else if(id===8) {
      horizon.add('drum',0xf7e3bd,x,21,at,4.5,34,4.5);
      horizon.add('dome',0x57b8d8,x,38,at,4.5,9,4.5);
      horizon.add('drum',0x287f9e,x,14,at,4.57,4,4.57);
      for(const side of [-1,1]) horizon.add('roof',0x4383a0,x+side*4.1,8.5,at,2.7,13,2.7);
      horizon.add('drum',0x446277,x,0.4,at,9,0.8,9);
    } else if(id===2) {
      for(const side of [-1,1]) {
        horizon.add('drum',0x565172,x+side*10,15,at,5,30,5);
        horizon.add('dome',0x9c81b3,x+side*10,30,at,5,7,5);
        horizon.add('box',0xe9bf8e,x+side*10,15,at+4.85,0.85,17,0.2,0,0,0,true);
      }
      horizon.add('arch',0x827397,x,13,at,6,8,2);
      horizon.add('box',0x625477,x,4,at,18,8,6);
    } else if(id===3) {
      horizon.add('drum',0x775c47,x,14,at,3.2,28,3.2);
      for(const [dx,dy,dz,r] of [[0,31,0,15],[-8,26,1,9],[9,26,-2,10],[2,23,4,7]]) {
        horizon.add('leaf',0x3b8b68,x+dx,dy,at+dz,r,r*0.61,r,0,dx,0);
      }
    } else if(id===7) {
      for(const [dx,height,tilt] of [[0,27,0],[-9,18,-0.22],[8,22,0.30]]) {
        horizon.add('rock',0x696071,x+dx,2,at,5,2.4,5);
        horizon.add('leaf',0xc374b8,x+dx,height*0.52,at,3.2,height*0.53,3.2,0,0,tilt);
      }
    } else {
      for(const side of [-1,0,1]) {
        const height=side===0?32:20;
        const tint=id===0?0x86b9b6:0xd6b880;
        horizon.add('rock',tint,x+side*7,height/2,at+Math.abs(side)*4,5,height/2,5);
        if(id===0) horizon.add('rock',0xcef1e8,x+side*7,height*0.83,at+Math.abs(side)*4,2.8,height*0.17,3);
      }
    }
  }
  // An unbroken distant landmass hides unloaded terrain seams at the edge of the view.
  horizon.add('box',0x8bad8a,0,-0.48,0,900,0.7,900);
  horizon.finish();

  // Four hands share one draw call. Animation only updates the small matrix buffer.
  const hands=new THREE.InstancedMesh(shapes.box,glow,4);
  hands.name='Ponteiros da Torre';
  root.add(hands);
  let lastTick=-1;
  function animate(seconds:number) {
    const tick=Math.floor(seconds*12);
    if(tick===lastTick) return;
    lastTick=tick;
    for(let i=0;i<4;i++) {
      const side=i<2?1:-1,minute=i%2===0;
      const angle=side*((minute?0.91:-0.85)+tick*(minute?0.005:0.00042));
      const length=minute?4.15:3.05;
      matrix.position.set(Math.sin(angle)*length/2,49+Math.cos(angle)*length/2,-332+side*(minute?10.19:10.08));
      matrix.rotation.set(0,0,-angle);
      matrix.scale.set(minute?0.39:0.55,length,0.15);
      matrix.updateMatrix();hands.setMatrixAt(i,matrix.matrix);
    }
    hands.instanceMatrix.needsUpdate=true;
  }
  for(let i=0;i<4;i++)hands.setColorAt(i,color.setHex(i%2===0?0xffec94:0xffb876));
  animate(0);
  hands.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,49,-332),13);

  function load(id:number):Zone {
    const group=new THREE.Group();
    const local:Solid[]=[];
    const {x:cx,z:cz}=coordinates[id];
    const p=painter(group);
    const body=(x:number,z:number,radius:number,bottom:number,top:number)=>local.push({x,z,radius,bottom,top});
    const aroundRamp = id===4;
    const divisions=aroundRamp?60:2, grid=REGION_SIZE/divisions;
    const coords=[],colors=[],indices=[],uv=[];
    for(let j=0;j<=divisions;j++) for(let i=0;i<=divisions;i++) {
      const x=cx-150+i*grid,z=cz-150+j*grid;
      coords.push(x,vertexHeight(x,z)-0.006,z);
      uv.push(x*.27,z*.27);
      const variation=.94+.056*Math.cos(x*.045)*Math.sin(z*.042);
      color.setHex(GROUND_COLORS[id]).multiplyScalar(variation);
      colors.push(color.r,color.g,color.b);
      if(i<divisions&&j<divisions) {const a=j*(divisions+1)+i;indices.push(a,a+divisions+1,a+1,a+1,a+divisions+1,a+divisions+2);}
    }
    const terrain=new THREE.BufferGeometry();
    terrain.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    terrain.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    terrain.setIndex(indices);terrain.computeVertexNormals();
    const route=(id===1||id===4);
    const ground=new THREE.Mesh(terrain,route?trailMaterials.lawn:terrainMaterial);
    ground.receiveShadow=true;
    group.add(ground);
    const trail=route?buildTowerTrail(id===4?-150:-300,id===4?-45.5:-150,floor):undefined;
    if (trail) {
      const paved=new THREE.Mesh(trail,trailMaterials.paving);
      paved.receiveShadow=true;
      group.add(paved);
    }
    const accent=ACCENTS[id];
    const px=id===4?5:cx;
    const padY=floor(px,cz);
    p.add('drum',0x224c60,px,padY+0.018,cz,2.2,0.035,2.2);
    p.add('ring',accent,px,padY+0.22,cz,1.68,1.68,1.68,Math.PI/2,0,0,true);
    // Mark both main axes. The north road has a chain of luminous chevrons so a child can follow it.
    for(let t=-142;t<=142;t+=12) {
      const z=cz+t;
      const x=route&&z<=0&&z>=-300?towerRoadX(z):cx;
      if(Math.abs(t)>7) {
        if (!(route && z<=-45.5 && z>=-300)) p.add('box',0x5c8483,x,floor(x,z)+0.05,z,2.5,0.09,1.3);
        if(id!==4||Math.abs(t)>18) p.add('box',0x68928d,cx+t,floor(cx+t,cz)+0.025,cz,1.3,0.05,2.5);
      }
    }
    if(route) {
      // Slice the ramp at mesh grid crossings, placing indicators tangent to the walkable surface.
      const from=id===4?-150:-300, to=id===4?-46:-150;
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
    if (id===4 || id===1) {
      const cream=0xf1e2bf, trim=0xffedcd, stone=0xcdae83, blue=0x3289aa, sill=0x658991;
      function palm(x:number,z:number,height:number,angle:number) {
        const y=floor(x,z),r=height*0.047;
        p.add('drum',0x9b7953,x,y+height*0.5,z,r,height,r);
        body(x,z,r,y,y+height);
        for(const band of [0.23,0.46,0.7,0.91])p.add('drum',0xbda57c,x,y+height*band,z,r*1.11,height*0.021,r*1.11);
        p.add('leaf',0x74a24a,x,y+height,z,r*2,r*2,r*2);
        for(let j=0;j<8;j++) {
          const yaw=angle+j*Math.PI/4;
          const reach=height*(j%2?0.66:0.77);
          p.add('frond',j%2?0x518e56:0x68a862,x,y+height,z,reach,reach,reach,0,yaw,j%2?0.24:-0.03);
        }
      }
      // Setbacks expose cream terraces between continuous bands of turquoise windows.
      function observatory(x:number,z:number,r:number,h:number,tint:number) {
        const y=floor(x,z);
        const tier=(radius:number,base:number,top:number,paint:number)=>{
          p.add('drum',paint,x,y+(base+top)/2,z,radius,top-base,radius);
          body(x,z,radius,y+base,y+top);
        };
        tier(r*1.07,0,0.8,stone);
        tier(r,0.8,h*0.33,cream);
        tier(r*0.97,h*0.33,h*0.48,sill);
        tier(r*1.03,h*0.48,h*0.53,trim);
        tier(r*0.79,h*0.53,h*0.83,tint);
        tier(r*0.84,h*0.83,h*0.89,cream);
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6,dx=Math.sin(a),dz=Math.cos(a);
          p.add('box',cream,x+dx*r*0.97,y+h*0.40,z+dz*r*0.97,0.26,h*0.16,0.34,0,a);
          p.add('box',cream,x+dx*r*0.79,y+h*0.68,z+dz*r*0.79,0.19,h*0.30,0.3,0,a);
        }
        const domeY=y+h*0.89,domeR=r*0.73,domeH=h*0.29;
        p.add('dome',tint,x,domeY,z,domeR,domeH,domeR);
        for(let i=0;i<4;i++)p.add('rib',trim,x,domeY,z,domeR+0.035,domeH+0.035,2,0,i*Math.PI/4);
        // Narrow crown tiers approximate the curved roof for jet-assisted landings.
        for(let step=0;step<8;step++) {
          const u=step/8;
          body(x,z,domeR*Math.sqrt(1-u*u),domeY+domeH*u,domeY+domeH*(step+1)/8);
        }
        p.add('drum',stone,x,domeY+domeH+0.24,z,0.35,0.5,0.35);
      }
      function arcade(x:number,z:number,r:number,yaw:number) {
        const y=floor(x,z), span=r*2;
        for(let i=-1;i<=1;i++){
          const cx=x+Math.cos(yaw)*span*i,cz=z-Math.sin(yaw)*span*i;
          p.add('arch',cream,cx,y+3.5,cz,r,r,0.95,0,yaw);
          for(let n=1;n<8;n++){
            const a=n*Math.PI/8,dx=r*Math.cos(a),h=y+3.5+r*Math.sin(a);
            body(cx+Math.cos(yaw)*dx,cz-Math.sin(yaw)*dx,r*0.26,h-r*0.14,h+r*0.14);
          }
        }
        for(const i of [-1.5,-0.5,0.5,1.5]) {
          const cx=x+Math.cos(yaw)*span*i,cz=z-Math.sin(yaw)*span*i;
          p.add('drum',stone,cx,y+0.18,cz,0.53,0.36,0.53);
          p.add('drum',cream,cx,y+1.85,cz,0.35,3.2,0.35);
          p.add('drum',trim,cx,y+3.36,cz,0.49,0.38,0.49);
          body(cx,cz,0.49,y,y+3.6);
        }
      }
      // A planted edge frames the road without putting foliage over the arrows.
      for (const [index,z] of (id===4?[-56,-73,-91,-117,-138]:[-159,-183,-204,-229,-251,-272,-286]).entries()) {
        const center=towerRoadX(z), width=towerTrailWidth(z);
        const side=index%2?-1:1;
        const x=center+side*(width+5.6), y=floor(x,z);
        const height=3.2+(index%3)*.63;
        p.add('drum',0x84654e,x,y+height*.47,z,.28,height*.94,.28);
        body(x,z,.29,y,y+height);
        for (const [ox,oz,r] of [[-.95,.28,1.66],[.86,-.36,1.48],[.16,.32,1.87]]) {
          p.add('crown',index%2?0x63a773:0x69af62,x+ox,y+height+oz,z+oz,r,r*.73,r*.90,0,z,0);
        }
        for (const opposite of [-1,1]) {
          const lx=center+opposite*(width+.45), ly=floor(lx,z);
          p.add('drum',0x507277,lx,ly+.38,z,.095,.76,.095);
          p.add('drum',0xc0a37e,lx,ly+.13,z,.21,.26,.21);
          p.add('dome',0xffe0a4,lx,ly+.68,z,.17,.21,.17,0,0,0,true);
          body(lx,z,.19,ly,ly+.89);
        }
      }
      // Group low plants outside the gold road markers and leave a clear route past every bend.
      for (const z of id===4?[-55,-78,-108,-135]:[-166,-187,-214,-240,-266]) {
        for (const side of [-1,1]) {
          const x=towerRoadX(z)+side*(6+(Math.abs(z)%5)*.4);
          for (let i=0;i<4;i++) {
            const px=x+side*i*.72, pz=z+Math.sin(i*2.4+z)*1.8, y=floor(px,pz);
            p.add('leaf',i%2?0x679e60:0x488575,px,y+.44,pz,.62+i*.08,.45,.67,0,z+i,0);
            if (i%2===0) p.add('leaf',0xf3bf8f,px,y+.79,pz,.18,.16,.18,0,i,0);
          }
        }
      }
      if(id===4) {
        observatory(-21,-59,5.6,9,blue);
        observatory(-36,-76,8.2,15,0x4d98ad);
        observatory(45,-75,8.5,17.8,0x5098b3);
        observatory(66,-91,6.8,10,0x56909f);
        arcade(-16,-52,2.4,0.23);
        arcade(45,-56,2.85,-0.4);
        for(const [x,z,h] of [[-8,-64,8],[31,-59,8.5],[-14,-82,10],[36,-84,7.2],[-7,-124,9],[28,-130,10.3]])palm(x,z,h,x);
      } else {
        // Low pavilions frame the tower face, leaving the approach and portal visible.
        arcade(0,-278,2.85,0);
        observatory(-24,-305,6.1,11.7,0x58899f);
        observatory(27,-311,7.2,14.3,0x6094ac);
        arcade(-22,-289,2.55,0.16);
        arcade(23,-295,2.55,-0.24);
        for(const [x,z,h] of [[14,-169,9],[-27,-185,9.7],[11,-242,8.8],[-15,-264,10],[-11,-291,7.7],[12,-302,9]])palm(x,z,h,x*0.35);
      }
    }
    const landmarkZ=cz-32;
    if(id===1) {
      body(cx,landmarkZ,11,0,8);
      body(cx,landmarkZ,8.4,8,43);
      body(cx,landmarkZ,10.4,43,55);
      body(cx,landmarkZ,9.8,55,72);
    } else if(id===8 || id===5) body(cx,landmarkZ,id===5?24:9,0,id===5?37.5:48);
    else if(id===2) {
      body(cx,landmarkZ,10,0,8);
      for(const side of [-1,1])body(cx+side*10,landmarkZ,5.5,0,38);
    } else if(id===3){
      body(cx,landmarkZ,3.2,0,27);
      body(cx,landmarkZ,15,23,40);
    } else if(id===7){
      for(const [dx,height] of [[0,27],[-9,18],[8,22]]) {
        body(cx+dx,landmarkZ,5,0,4.4);
        body(cx+dx,landmarkZ,5,4.4,height);
      }
    } else if(id!==4) for(const s of [-1,0,1])body(cx+s*7,landmarkZ+Math.abs(s)*4,5,0,s===0?32:20);
    for(let k=0;k<32;k++) {
      const x=cx+(k*71+id*31)%263-131,z=cz+(k*97+id*13)%263-131;
      if(Math.abs(x-cx)<15||Math.abs(z-cz)<10||Math.abs(x-towerRoadX(z))<8||
         (id===4 && Math.hypot(x,z)<58))continue;
      const y=floor(x,z),s=0.8+(k%5)*0.18;
      if(id===3||id===4) {
        const height=(id===3?7:4)*s;
        p.add('drum',0x654e47,x,y+height/2,z,0.66*s,height,0.66*s);
        p.add('leaf',k%2?0x49866a:0x57997b,x,y+height+1.5*s,z,3*s,3.2*s,3*s);
        body(x,z,0.66*s,y,y+height);
        body(x,z,2.7*s,y+height,y+height+4*s);
      } else if(id===8) {
        const direction=k*Math.PI/2;
        p.add('box',0x496779,x,y+1.1*s,z,3.2*s,2.2*s,2.7*s,0,direction);
        p.add('box',0xf0d4a0,x,y+2.24*s,z,2.9*s,0.12*s,2.45*s,0,direction);
        body(x,z,2*s,y,y+2.3*s);
      } else {
        const paint=id===5?0x735254:id===2?0x625574:id===6?0xc39b6c:0x77978d;
        p.add('rock',paint,x,y+1.25*s,z,1.55*s,1.25*s,1.55*s,0,k);
        body(x,z,1.5*s,y,y+2.5*s);
        if(id===7||id===0||id===5){
          const height=(id===7?4.5:id===0?2.5:1.1)*s;
          p.add('leaf',id===5?0xe77945:k%2?accent:0xbb7abb,x,y+2*s+height/2,z,s,height/2,s,0,k,0.22,id===5);
          body(x,z,s,y+2*s,y+2*s+height);
        }
      }

    }
    p.finish();root.add(group);
    return {group,terrain,trail,solids:local};
  }
  function unload(id:number,zone:Zone) {
    root.remove(zone.group);
    zone.group.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose();});
    zone.terrain.dispose();zone.trail?.dispose();loaded.delete(id);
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
    Object.values(shapes).forEach(g=>g.dispose());matte.dispose();glow.dispose();glazing.dispose();foliage.dispose();trees.dispose();terrainMaterial.dispose();trailMaterials.dispose();
    solids.length=0;root.clear();
  }
  update(0,0);
  return {root,update,animate,dispose,floor,solids};
}
