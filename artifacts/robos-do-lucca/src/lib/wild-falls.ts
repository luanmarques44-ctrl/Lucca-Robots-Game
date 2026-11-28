import * as THREE from 'three';

export const wildLookout = {x:-318,z:-6};
const cliff = {x:-331,z:-15};
const pond = {x:-323,z:-15};

export function buildWildFalls() {
  const root=new THREE.Group();
  const ground=new THREE.CircleGeometry(1,42);
  ground.rotateX(-Math.PI/2);
  const time={value:0};
  const water=(fall:boolean)=>new THREE.ShaderMaterial({
    uniforms:{uTime:time,uFall:{value:fall?1:0}},
    side:fall?THREE.DoubleSide:THREE.FrontSide,
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float uTime;
      uniform float uFall;
      varying vec2 st;
      void main(){
        vec2 p=st-.5;
        float radial=length(p);
        float waves=sin(radial*95.-uTime*3.7+1.2*sin(p.x*18.));
        float glint=smoothstep(.76,.99,waves);
        float streams=sin(p.x*67.+3.*sin(st.y*7.+uTime*2.7));
        float fallLines=smoothstep(.35,1.,streams)*(.55+.45*sin(st.y*24.+uTime*5.));
        vec3 pond=mix(vec3(.015,.18,.19),vec3(.11,.48,.39),glint*.48+radial*.32);
        vec3 fall=mix(vec3(.07,.40,.42),vec3(.65,.95,.88),fallLines*.57+pow(1.-st.y,5.)*.41);
        gl_FragColor=vec4(mix(pond,fall,uFall),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const shore=new THREE.Mesh(ground,new THREE.MeshLambertMaterial({color:0x36534d}));
  shore.scale.set(9.35,1,7.3);
  shore.position.set(pond.x,.035,pond.z);
  const pool=new THREE.Mesh(ground,water(false));
  pool.scale.set(8.65,1,6.4);
  pool.position.set(pond.x,.045,pond.z);
  const veil=new THREE.Mesh(new THREE.PlaneGeometry(5.3,8.5,5,1),water(true));
  veil.rotation.y=Math.PI/2;
  veil.rotation.x=.062;
  veil.position.set(cliff.x+3.65,4.27,cliff.z);

  const rockPaint=new THREE.MeshLambertMaterial({color:0xffffff});
  const rock=new THREE.DodecahedronGeometry(1);
  const bank=new THREE.InstancedMesh(rock,rockPaint,29);
  const pose=new THREE.Object3D(), tint=new THREE.Color();
  const colors=[0x446258,0x536864,0x354b4a,0x61766d];
  for(let i=0;i<bank.count;i++){
    const farWall=i<9;
    const angle=(i-9)*Math.PI*2/20;
    if(farWall){
      const tier=Math.floor(i/3);
      pose.position.set(cliff.x-.4-tier*.35,1.5+tier*2.4,cliff.z+(i%3-1)*3.05);
      pose.scale.set(3.1-tier*.23,2.65-tier*.22,3.15-tier*.17);
    }else{
      const radius=.55+(i*7%5)*.14;
      pose.position.set(pond.x+9.12*Math.cos(angle),.26,pond.z+6.85*Math.sin(angle));
      pose.scale.set(radius,.37+radius*.26,radius*.9);
    }
    pose.rotation.set(0,.74*i,.08*Math.sin(i));
    pose.updateMatrix();
    bank.setMatrixAt(i,pose.matrix);
    bank.setColorAt(i,tint.setHex(colors[i%colors.length]));
  }

  const board=new THREE.BoxGeometry(1,1,1);
  const lane=new THREE.InstancedMesh(board,rockPaint,24);
  for(let i=0;i<lane.count;i++){
    const t=i/(lane.count-1);
    pose.position.set(-288-30*t,.009,-10+4*t+1.35*Math.sin(t*Math.PI));
    pose.scale.set(.97,.032,2.3+Math.sin(i*2)*.43);
    pose.rotation.set(0,.05*Math.cos(i),0);
    pose.updateMatrix();
    lane.setMatrixAt(i,pose.matrix);
    lane.setColorAt(i,tint.setHex(i%3===0?0x9ca580:0x809178));
  }

  const glow=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,7,5),
    new THREE.MeshBasicMaterial({color:0x8af7ca}),8);
  for(let i=0;i<glow.count;i++){
    const t=i/(glow.count-1);
    pose.position.set(-288-30*t,.26,-10+4*t+1.35*Math.sin(t*Math.PI)+(i%2?1.6:-1.6));
    pose.scale.setScalar(1);
    pose.rotation.set(0,0,0);
    pose.updateMatrix();
    glow.setMatrixAt(i,pose.matrix);
  }
  root.add(shore,pool,veil,bank,lane,glow);
  root.visible=false;
  const solids=[{x:cliff.x-1,z:cliff.z,radius:4.6,bottom:0,top:8.4}];
  return {root,solids,update(x:number,z:number,seconds:number,exploring:boolean){
    root.visible=exploring && Math.hypot(x-pond.x,z-pond.z)<105;
    if(root.visible) time.value=seconds;
  }};
}
