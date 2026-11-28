import * as THREE from 'three';

// The boardwalk follows the existing lights from the plaza to the north shore.
function bridgeX(z:number) {
  if (z>=-15) return 4+0.9*(z+15)/7;
  if (z>=-35) return 6-(z+35)*0.1;
  return 6+(-35-z)*8/35;
}
function deck(z:number) {
  return 0.018+0.48*Math.sin(Math.PI*THREE.MathUtils.clamp((-9-z)/37,0,1))**2;
}
export function bridgeFloor(x:number,z:number) {
  return z<=-9 && z>=-46 && Math.abs(x-bridgeX(z))<=2.05 ? deck(z) : 0;
}

export function buildCityLagoon() {
  const root=new THREE.Group();
  const points:number[]=[], uv:number[]=[], indices:number[]=[];
  const banks:number[]=[], bankFaces:number[]=[], bankColors:number[]=[];
  const sand=new THREE.Color(0xc9b78a), moss=new THREE.Color(0x8bac71);
  for(let i=0;i<=96;i++) {
    const a=Math.PI*2*i/96,c=Math.cos(a),s=Math.sin(a);
    const bay=1+0.072*Math.cos(3*a)+0.043*Math.sin(5*a);
    const x=33*c*bay,z=-8+36*s*bay;
    points.push(14.14*c,0.042,17.46*s, x,0.042,z);
    const width=1.08+.53*Math.sin(a*7+1.6);
    banks.push(x,0.039,z,x+c*.45,.047,z+s*.45,x+c*width,.014,z+s*width);
    bankColors.push(sand.r,sand.g,sand.b,sand.r,sand.g,sand.b,moss.r,moss.g,moss.b);
    uv.push(i/96,0,i/96,1);
    if(i<96) {
      const k=i*2,b=i*3;
      indices.push(k,k+2,k+1,k+1,k+2,k+3);
      bankFaces.push(b,b+3,b+1,b+1,b+3,b+4,b+1,b+4,b+2,b+2,b+4,b+5);
    }
  }
  const surface=new THREE.BufferGeometry();
  surface.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  surface.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  surface.setIndex(indices);
  const clock={value:0};
  const water=new THREE.ShaderMaterial({
    uniforms:{uTime:clock},side:THREE.DoubleSide,
    vertexShader:`varying vec3 vWorld;
      varying float vShore;
      void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz; vShore=uv.y;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
    fragmentShader:`uniform float uTime;
      varying vec3 vWorld; varying float vShore;
      void main(){
        vec2 p=vWorld.xz;
        float a=sin(p.x*1.4+p.y*2.25+uTime*0.85+0.48*sin(p.y*0.72));
        float b=sin(p.y*3.12-p.x*0.69-uTime*1.06+0.9*sin(p.x*0.47));
        float c=sin(p.y*4.26+p.x*2.72-a*.65+uTime*1.35);
        float shore=min(vShore,1.-vShore);
        float depth=smoothstep(.01,.30,shore);
        vec3 col=mix(vec3(.10,.65,.53),vec3(.005,.21,.29),depth);
        float fade=1.-smoothstep(26.,100.,distance(cameraPosition,vWorld));
        vec3 normal=normalize(vec3(.075*a+.032*c,1.,.072*b));
        vec3 view=normalize(cameraPosition-vWorld);
        float fresnel=pow(1.-max(0.,dot(view,normal)),3.);
        vec3 reflected=reflect(-view,normal);
        float sky=clamp(reflected.y,0.,1.);
        vec3 skyColor=mix(vec3(.65,.84,.82),vec3(.19,.52,.66),sky);
        col=mix(col,skyColor,.50*fresnel);
        col+=vec3(.65,.83,.67)*pow(max(0.,dot(normal,normalize(view+normalize(vec3(.4,.68,.42))))),125.)*fade;
        float ripples=smoothstep(1.38,1.92,a+b+.12*c);
        col+=vec3(.045,.13,.125)*ripples*fade;
        float edgeWave=1.-smoothstep(.0005,.010,abs(shore-.012-.005*a));
        col+=vec3(.36,.55,.43)*edgeWave*(.50+.21*b)*fade;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  root.add(new THREE.Mesh(surface,water));
  const bank=new THREE.BufferGeometry();
  bank.setAttribute('position',new THREE.Float32BufferAttribute(banks,3));
  bank.setAttribute('color',new THREE.Float32BufferAttribute(bankColors,3));
  bank.setIndex(bankFaces);
  bank.computeVertexNormals();
  const shore=new THREE.Mesh(bank,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
  shore.receiveShadow=true;
  root.add(shore);
  const plank=new THREE.BoxGeometry(1,1,1);
  const paint=new THREE.MeshLambertMaterial({color:0xffffff});
  const pieces:{matrix:THREE.Matrix4,color:THREE.Color}[]=[];
  const at=new THREE.Object3D();
  function block(x:number,y:number,z:number,w:number,h:number,d:number,tint:number,angle=0){
    at.position.set(x,y,z);at.scale.set(w,h,d);at.rotation.set(0,angle,0);at.updateMatrix();
    pieces.push({matrix:at.matrix.clone(),color:new THREE.Color(tint)});
  }
  for(let i=0;i<74;i++){
    const z=-9.25-i*0.5,x=bridgeX(z),top=deck(z);
    const angle=Math.atan2(bridgeX(z+0.25)-bridgeX(z-0.25),0.5);
    block(x,top-0.065,z,4.1,0.13,0.505,i%4===0?0xe0cfac:0xe8dcc3,angle);
    for(const side of [-1,1]){
      block(x+side*1.87,top+0.013,z,0.095,0.035,0.51,0x6eafb0,angle);
      if(i%6===0) block(x+side*1.68,top+0.026,z,0.13,0.048,0.33,0xffe3a2,angle);
    }
    if(i%10===6) for(const side of [-1,1]) {
      block(x+side*0.24,top+0.025,z,0.16,0.04,0.77,0xffcd55,angle+side*0.72);
    }
  }
  const walkway=new THREE.InstancedMesh(plank,paint,pieces.length);
  pieces.forEach(({matrix,color},i)=>{walkway.setMatrixAt(i,matrix);walkway.setColorAt(i,color);});
  walkway.receiveShadow=true;root.add(walkway);
  return {root,update(time:number){clock.value=time;}};
}
