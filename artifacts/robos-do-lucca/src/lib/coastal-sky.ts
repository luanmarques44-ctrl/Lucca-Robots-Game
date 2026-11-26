import * as THREE from 'three';

// A cylindrical panorama baked once; distant ridges and cloud light need no per-frame work.
export function coastalSky() {
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=512;
  const ctx=canvas.getContext('2d')!;
  const sky=ctx.createLinearGradient(0,0,0,512);
  for(const [stop,color] of [[0,'#4aabc8'],[0.32,'#91ccdb'],[0.48,'#d7e9df'],[0.56,'#ecedcf'],[1,'#b6ded2']] as const) sky.addColorStop(stop,color);
  ctx.fillStyle=sky;ctx.fillRect(0,0,1024,512);
  for(let i=0;i<16;i++){
    const x=(i*237+72)%1024,y=161+28*Math.sin(i*1.8);
    for(let j=0;j<10;j++){
      const cx=x+(j-5)*5, cy=y-12*Math.sin(j*Math.PI/10), radius=8+4*Math.sin(i+j);
      for(const wrap of [-1024,0,1024]) {
        ctx.save();ctx.translate(cx+wrap,cy);ctx.scale(1.65,0.82);
        const fill=ctx.createRadialGradient(0,0,0,0,0,radius);
        fill.addColorStop(0,'rgba(255,251,232,0.76)');fill.addColorStop(0.7,'rgba(254,252,239,0.58)');fill.addColorStop(1,'rgba(255,255,250,0)');
        ctx.fillStyle=fill;ctx.fillRect(-radius,-radius,2*radius,2*radius);ctx.restore();
      }
    }
  }
  for(let layer=0;layer<3;layer++){
    const base=253+layer*4, amplitude=27-layer*5;
    const mountain=ctx.createLinearGradient(0,base-amplitude,0,base+6);
    mountain.addColorStop(0,['#a1c5c5','#91b8b7','#87afac'][layer]);mountain.addColorStop(1,'#cbddd2');
    ctx.fillStyle=mountain;ctx.beginPath();ctx.moveTo(0,512);
    for(let x=0;x<=1024;x++){
      const a=x/1024*Math.PI*2;
      const ridge=Math.abs(Math.sin(4*a+layer)+0.32*Math.sin(11*a+2*layer)+0.17*Math.cos(19*a)+0.05*Math.sin(57*a));
      ctx.lineTo(x,base-amplitude*ridge);
    }
    ctx.lineTo(1024,512);ctx.closePath();ctx.fill();
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=THREE.RepeatWrapping;
  return texture;
}
