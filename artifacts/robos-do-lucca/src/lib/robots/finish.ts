import * as THREE from 'three';

export function finishRobot(root:THREE.Group, accent:number) {
  const materials=new Set<THREE.MeshStandardMaterial>();
  root.traverse(object=>{
    if(!(object instanceof THREE.Mesh))return;
    const surfaces=Array.isArray(object.material)?object.material:[object.material];
    for(const surface of surfaces)if(surface instanceof THREE.MeshStandardMaterial)materials.add(surface);
  });
  const edgeTint=new THREE.Color(accent).lerp(new THREE.Color(0xc4e3ff),.70);
  for(const surface of materials){
    surface.onBeforeCompile=shader=>{
      shader.uniforms.robotEdgeTint={value:edgeTint};
      shader.fragmentShader='uniform vec3 robotEdgeTint;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float edge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float upperEdge = mix(0.38, 1.0, smoothstep(-0.5, 0.7, normal.y));
        outgoingLight += robotEdgeTint * edge * edge * upperEdge * 0.18;
        #include <opaque_fragment>
      `);
    };
    surface.customProgramCacheKey=()=> 'robot-edge-light';
  }
}

export function buildContactShadow(){
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{opacity:{value:.27}},
    vertexShader:`varying vec2 vGroundUv;
      void main() {
        vGroundUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,
    fragmentShader:`varying vec2 vGroundUv;
      uniform float opacity;
      void main() {
        float distanceFromCenter=length(vGroundUv-.5)*2.0;
        float strength=1.0-smoothstep(.04,.98,distanceFromCenter);
        gl_FragColor=vec4(.036,.078,.085,opacity*strength*strength);
        #include <colorspace_fragment>
      }`,
  });
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);
  mesh.rotation.x=-Math.PI/2;
  return {mesh,update(position:THREE.Vector3,floor:number,yaw:number,driving:boolean){
    const height=Math.max(0,position.y-floor);
    const spread=1+Math.min(height,3)*.23;
    mesh.position.set(position.x,floor+.025,position.z);
    mesh.rotation.z=yaw;
    mesh.scale.set(spread*(driving?.94:.68),spread*(driving?1.28:.69),1);
    material.uniforms.opacity.value=.32/(1+height*.85);
  }};
}
