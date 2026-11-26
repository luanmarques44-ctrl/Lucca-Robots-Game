import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {robotModels} from '../lib/robots';
import {finishRobot} from '../lib/robots/finish';
import type {ClassId} from '../lib/profile';
import {CHARACTER_DATA} from '../data/characters';

const focus:Record<ClassId,[height:number,span:number]>={
  ostronauti:[2.54,1.25], cabecaDura:[2.51,1.39], lancaChamas:[2.59,1.65],
  magico:[2.45,1.22], senhorTempo:[2.84,1.67], martelaca:[2.34,1.24], espinhoso:[2.56,1.35],
};

export function RobotPortrait({id}:{id:ClassId}){
  const mount=useRef<HTMLDivElement>(null);
  const rotate=useRef<(angle:number)=>void>(()=>{});
  const [angleIndex,setAngleIndex]=useState(0);
  const [unavailable,setUnavailable]=useState(false);
  const record=CHARACTER_DATA[id];
  useEffect(()=>{
    const host=mount.current!;
    let renderer:THREE.WebGLRenderer;
    try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); }
    catch { setUnavailable(true);return; }

    const [height,span]=focus[id];
    const model=robotModels[id]().root;
    const scene=new THREE.Scene();
    finishRobot(model,record.color);
    scene.add(model,new THREE.HemisphereLight(0xfff2e0,0x77a7ce,1.55));
    const key=new THREE.DirectionalLight(0xffffff,2.7);
    key.position.set(-3,5,5);
    const fill=new THREE.DirectionalLight(0x74d7ff,1.35);
    fill.position.set(3,2,-3);
    scene.add(key,fill);
    const camera=new THREE.OrthographicCamera(-span/2,span/2,span/2,-span/2,.1,16);
    camera.position.set(0,height+.12,5);
    camera.lookAt(0,height,0);
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
    renderer.setSize(184,184);
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.08;
    renderer.domElement.className='robot-portrait-canvas';
    renderer.domElement.setAttribute('aria-hidden','true');
    host.append(renderer.domElement);
    rotate.current=(angle)=>{
      model.rotation.y=angle;
      renderer.render(scene,camera);
    };
    rotate.current(0);

    return ()=>{
      rotate.current=()=>{};
      const geometries=new Set<THREE.BufferGeometry>(), materials=new Set<THREE.Material>();
      model.traverse(object=>{
        if(!(object instanceof THREE.Mesh))return;
        geometries.add(object.geometry);
        for(const material of Array.isArray(object.material)?object.material:[object.material])materials.add(material);
      });
      geometries.forEach(geometry=>geometry.dispose());
      materials.forEach(material=>{
        if(material instanceof THREE.MeshStandardMaterial)material.map?.dispose();
        material.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  },[id,record.color]);

  return <div className="robot-portrait">
    <div ref={mount} className="robot-portrait-pane" role="img" aria-label={'Rosto 3D de '+record.name}>
      {unavailable&&<p role="status">Visualização 3D indisponível.</p>}
    </div>
    {!unavailable&&<div className="robot-portrait-angles" aria-label="Ângulo do modelo">
      {['Frente','Perfil','Costas'].map((label,index)=><button key={label} className="game-toolbar-button"
        aria-pressed={angleIndex===index} onClick={()=>{setAngleIndex(index);rotate.current(index*Math.PI/2);}}>
        {label}
      </button>)}
    </div>}
  </div>;
}
