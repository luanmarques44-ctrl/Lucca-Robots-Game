import type * as THREE from 'three';
import type { Quality } from './profile';

export const qualityNames: Record<Quality,string> = {
  auto:'Automático', high:'Alto', medium:'Médio', low:'Baixo', battery:'Economia',
};
export function controlRenderer(renderer: THREE.WebGLRenderer, sun: THREE.DirectionalLight, particles?: THREE.Points) {
  const touchDisplay = window.matchMedia('(pointer: coarse)').matches;
  const minAutoRatio = touchDisplay ? .75 : 1;
  const initialAutoRatio = touchDisplay ? 1 : 1.5;
  let mode: Quality | undefined;
  let ratio = initialAutoRatio, slowWindows = 0, fastWindows = 0, frames = 0, elapsed = 0;
  let avg = 0, fps = 0;
  const reset = () => { elapsed=0; frames=0; slowWindows=0; fastWindows=0; };
  function apply() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, ratio));
    const shadows = mode === 'high' || mode === 'medium' || (mode === 'auto' && ratio > 1.01);
    renderer.shadowMap.enabled = shadows;
    sun.castShadow = shadows;
    if (particles) {
      const n = particles.geometry.getAttribute('position').count;
      particles.geometry.setDrawRange(0, Math.round(n * (shadows ? 1 : 0.25)));
    }
  }
  function configure(value: Quality) {
    if (mode === value) return;
    mode = value;
    ratio = value === 'high' ? 2 : value === 'medium' ? 1.25 : value === 'auto' ? initialAutoRatio : 1;
    reset();
    apply();
  }
  function sample(ms: number) {
    if (ms <= 0) return;
    elapsed += ms;
    frames++;
    if (elapsed < 1000) return;
    avg = elapsed / frames;
    fps = Math.round(1000 / avg);
    frames = 0; elapsed = 0;
    if (mode !== 'auto') return;
    slowWindows = avg > 22 ? slowWindows + 1 : 0;
    fastWindows = avg < 17.8 ? fastWindows + 1 : 0;
    const next = slowWindows >= 2 ? Math.max(minAutoRatio,ratio-0.25) :
      fastWindows >= 6 ? Math.min(2,window.devicePixelRatio || 1,ratio+0.25) : ratio;
    if (ratio !== next) {ratio = next; reset(); apply();}
  }
  function report(zone: string) {
    const {render,memory} = renderer.info;
    return [zone, (mode ? qualityNames[mode]+' · ' : '')+fps+' FPS · '+avg.toFixed(1)+' ms · '+renderer.getPixelRatio().toFixed(2)+'×',
      render.calls+' desenhos · '+render.triangles+' triângulos',
      'GPU: '+memory.geometries+' geometrias · '+memory.textures+' texturas'].join('\n');
  }
  return {configure,sample,report,reset};
}
