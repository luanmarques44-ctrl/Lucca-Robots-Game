import * as THREE from 'three';
import type { ClassId } from '../profile';

// Sections from neck to crown. Depth is measured separately toward face and occiput.
type Section=readonly [y:number,halfWidth:number,front:number,back:number];
type Sculpt={sections:readonly Section[]; exponent:number};
const sculpts:Record<ClassId,Sculpt>={
  ostronauti:{exponent:.87,sections:[
    [-.434,.09,.07,.075],[-.409,.238,.235,.226],[-.346,.382,.345,.326],
    [-.239,.467,.388,.386],[-.087,.504,.413,.423],[.087,.507,.414,.436],
    [.218,.464,.392,.401],[.328,.372,.330,.336],[.403,.232,.227,.214],[.437,.03,.034,.032],
  ]},
  cabecaDura:{exponent:.80,sections:[
    [-.406,.14,.124,.13],[-.372,.357,.295,.273],[-.291,.443,.379,.329],
    [-.138,.499,.429,.389],[.012,.538,.442,.421],[.155,.521,.425,.415],
    [.289,.445,.373,.378],[.393,.318,.272,.282],[.451,.157,.148,.164],[.469,.03,.033,.036],
  ]},
  martelaca:{exponent:.61,sections:[
    [-.249,.112,.115,.114],[-.232,.269,.256,.236],[-.189,.365,.32,.305],
    [-.093,.411,.354,.342],[.07,.423,.354,.355],[.198,.391,.334,.344],
    [.292,.326,.292,.299],[.365,.226,.211,.222],[.402,.087,.083,.097],
  ]},
  espinhoso:{exponent:.53,sections:[
    [-.180,.09,.102,.088],[-.162,.256,.227,.196],[-.093,.365,.268,.234],
    [.071,.397,.278,.25],[.193,.382,.262,.25],[.263,.310,.224,.218],
    [.301,.213,.168,.170],[.31,.07,.062,.058],
  ]},
  magico:{exponent:.89,sections:[
    [-.186,.054,.285,.059],[-.147,.111,.312,.066],[-.106,.156,.334,.102],
    [-.053,.202,.353,.138],[.012,.228,.371,.163],[.084,.235,.366,.178],
    [.151,.227,.361,.177],[.213,.222,.35,.171],[.286,.201,.324,.142],[.352,.14,.274,.09],[.372,.068,.222,.038],
  ]},
  senhorTempo:{exponent:.73,sections:[
    [-.182,.072,.266,.07],[-.151,.125,.305,.10],[-.094,.17,.329,.129],
    [-.032,.216,.348,.151],[.036,.229,.351,.177],[.105,.224,.349,.168],
    [.173,.216,.341,.161],[.235,.210,.322,.153],[.297,.16,.282,.123],[.328,.054,.192,.059],
  ]},
  lancaChamas:{exponent:.88,sections:[
    [.155,.08,.254,.106],[.217,.148,.321,.199],[.292,.224,.390,.246],
    [.386,.277,.425,.287],[.501,.289,.438,.305],[.593,.292,.427,.293],
    [.691,.249,.388,.246],[.782,.177,.338,.211],[.842,.085,.264,.158],
  ]},
};

export function sculptHead(id:ClassId) {
  const {sections,exponent}=sculpts[id];
  const around=32;
  const across:number[]=[], uv:number[]=[], indices:number[]=[];
  const bottom=sections[0][0], top=sections.at(-1)![0];
  const shaped=(value:number)=>Math.sign(value)*Math.abs(value)**exponent;
  const rings:Section[]=[];
  for(let row=0;row<sections.length-1;row++){
    const start=sections[row], end=sections[row+1];
    rings.push(start);
    // Smooth the highlight between drawn sections without modifying their proportions.
    rings.push([0,1,2,3].map(axis=>{
      const before=sections[row-1]?.[axis]??start[axis];
      const after=sections[row+2]?.[axis]??end[axis];
      const center=(9*(start[axis]+end[axis])-before-after)/16;
      return THREE.MathUtils.clamp(center,Math.min(start[axis],end[axis]),Math.max(start[axis],end[axis]));
    }) as unknown as Section);
  }
  rings.push(sections.at(-1)!);
  rings.forEach(([y,width,front,back],row)=>{
    for(let column=0;column<around;column++){
      const angle=column/around*Math.PI*2;
      const depth=front+back, center=(front-back)/2;
      across.push(width*shaped(Math.sin(angle)),y,center+depth*.5*shaped(Math.cos(angle)));
      uv.push(column/around,(y-bottom)/(top-bottom));
      if(row<rings.length-1){
        const a=row*around+column,b=row*around+(column+1)%around;
        indices.push(a,b,a+around,b,b+around,a+around);
      }
    }
  });
  const last=(rings.length-1)*around;
  across.push(0,bottom,(rings[0][2]-rings[0][3])*.5,0,top,(rings.at(-1)![2]-rings.at(-1)![3])*.5);
  uv.push(.5,0,.5,1);
  for(let i=0;i<around;i++){
    const next=(i+1)%around;
    indices.push(last+around,next,i,last+around+1,last+i,last+next);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(across,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function sculptPaint(material:THREE.MeshStandardMaterial) {
  const finish=material.clone();
  const width=128,height=64;
  const rgba=new Uint8Array(width*height*4);
  for(let y=0;y<height;y++){
    for(let x=0;x<width;x++){
      const pixel=(y*width+x)*4;
      const grain=((x*39+y*17+x*y*7)%13)/13;
      const band=1.6*Math.sin(y*.43)+1.1*Math.sin(y*1.19);
      const tone=Math.round(247+band+grain*4);
      rgba[pixel]=rgba[pixel+1]=rgba[pixel+2]=tone;
      rgba[pixel+3]=255;
    }
  }
  const texture=new THREE.DataTexture(rgba,width,height);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.wrapS=THREE.RepeatWrapping;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.magFilter=THREE.LinearFilter;
  texture.generateMipmaps=true;
  texture.needsUpdate=true;
  finish.map=texture;
  return finish;
}
