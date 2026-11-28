import type {PowerShape} from '../data/robot-actions';

type Voice = { from:number; to:number; gain:number; start:number; length:number };
type Texture = { gain:number; cutoff:number; length:number; highPass?:boolean };
type Effect = { tones:Voice[]; noise?:Texture };
const tone = (from:number,to:number,gain:number,length:number,start=0):Voice => ({from,to,gain,start,length});
const effects = {
  stone:{tones:[tone(140,65,.31,.085),tone(500,270,.11,.050)],noise:{gain:.22,cutoff:.22,length:.073}},
  grass:{tones:[tone(110,46,.20,.09)],noise:{gain:.42,cutoff:.30,length:.13,highPass:true}},
  bridge:{tones:[tone(210,92,.36,.11),tone(431,330,.13,.067)],noise:{gain:.12,cutoff:.14,length:.055}},
  swing:{tones:[tone(215,100,.14,.14)],noise:{gain:.47,cutoff:.29,length:.15,highPass:true}},
  strike:{tones:[tone(170,58,.46,.14),tone(570,345,.15,.095),tone(950,590,.10,.079)],noise:{gain:.30,cutoff:.37,length:.095}},
  hurt:{tones:[tone(230,66,.34,.16),tone(133,73,.28,.19)],noise:{gain:.26,cutoff:.12,length:.16}},
  jump:{tones:[tone(135,355,.25,.18),tone(270,545,.095,.13,.025)],noise:{gain:.08,cutoff:.22,length:.074}},
  jet:{tones:[tone(96,172,.30,.40),tone(200,415,.11,.24)],noise:{gain:.48,cutoff:.20,length:.39}},
  land:{tones:[tone(120,48,.48,.14),tone(480,290,.12,.083)],noise:{gain:.28,cutoff:.15,length:.11}},
  collect:{tones:[tone(659,659,.28,.17),tone(880,880,.25,.18,.072),tone(1319,1319,.19,.22,.14)]},
  success:{tones:[tone(523,523,.24,.24),tone(659,659,.24,.24,.08),tone(784,784,.23,.24,.16),tone(1047,1047,.19,.29,.25)]},
  portal:{tones:[tone(210,500,.21,.25),tone(412,824,.20,.28,.11),tone(618,1030,.16,.32,.20)]},
  energy:{tones:[tone(455,105,.32,.25),tone(901,250,.20,.23),tone(185,78,.19,.30)],noise:{gain:.24,cutoff:.35,length:.19}},
  magic:{tones:[tone(420,1060,.22,.23),tone(735,1430,.18,.22,.07),tone(1090,1710,.14,.25,.12)]},
  fire:{tones:[tone(154,69,.25,.32)],noise:{gain:.60,cutoff:.23,length:.32}},
  slam:{tones:[tone(102,40,.54,.25),tone(359,144,.19,.18)],noise:{gain:.34,cutoff:.18,length:.24}},
  shield:{tones:[tone(430,430,.23,.19),tone(645,645,.23,.20,.058),tone(860,860,.22,.21,.116)]},
  block:{tones:[tone(560,490,.25,.15),tone(830,720,.22,.16,.025)],noise:{gain:.18,cutoff:.33,length:.068}},
  waterfall:{tones:[],noise:{gain:.68,cutoff:.15,length:1.35}},
  lavaAmbience:{tones:[tone(115,77,.36,.24),tone(183,121,.23,.29,.24),tone(135,91,.22,.22,.51)],noise:{gain:.48,cutoff:.1,length:.78}},
  lava:{tones:[tone(185,60,.31,.27),tone(309,91,.18,.27,.055)],noise:{gain:.37,cutoff:.23,length:.29}},
} satisfies Record<string,Effect>;

type Cue = keyof typeof effects;
const sampleRate = 24000;
const storageKey = 'rdl:sound-effects';
const buffers = new Map<Cue,AudioBuffer>();
const playedAt = new Map<Cue,number>();
let context:AudioContext|undefined, output:GainNode|undefined;
let muted=false, voices=0;
try { muted=localStorage.getItem(storageKey)==='off'; } catch { /* Optional preference. */ }

export const soundEffectsEnabled = () => !muted;

export function toggleSoundEffects() {
  muted=!muted;
  if (context && output) output.gain.setTargetAtTime(muted?0:.52,context.currentTime,.025);
  try {localStorage.setItem(storageKey,muted?'off':'on');} catch { /* Plays without storage. */ }
  return !muted;
}

export function unlockGameAudio() {
  if (muted) return;
  try {
    if (!context) {
      const audio=new AudioContext();
      output=audio.createGain();
      output.gain.value=.52;
      output.connect(audio.destination);
      context=audio;
    }
    if (context.state!=='running') void context.resume().catch(()=>{});
  } catch { /* Browsers without Web Audio can still play. */ }
}

function renderEffect(audio:AudioContext,cue:Cue) {
  const {tones,noise}:Effect=effects[cue];
  const length=Math.max(noise?.length??0,...tones.map(voice=>voice.start+voice.length));
  const buffer=audio.createBuffer(1,Math.ceil(sampleRate*(length+.01)),sampleRate);
  const samples=buffer.getChannelData(0);
  const envelope=(t:number,attack:number)=>Math.min(1,t/attack)*Math.exp(-5*t)*(1-t);
  for (const voice of tones) {
    let phase=0;
    const count=Math.floor(voice.length*sampleRate), from=Math.floor(voice.start*sampleRate);
    for (let i=0;i<count;i++) {
      const t=i/count;
      phase+=2*Math.PI*(voice.from+(voice.to-voice.from)*t)/sampleRate;
      samples[from+i]+=Math.sin(phase)*voice.gain*envelope(t,.045);
    }
  }
  if (noise) {
    let smooth=0,seed=13873;
    const count=Math.floor(noise.length*sampleRate);
    for (let i=0;i<count;i++) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const white=seed/2147483648-1;
      smooth+=noise.cutoff*(white-smooth);
      samples[i]+=(noise.highPass?white-smooth:smooth)*noise.gain*envelope(i/count,.08);
    }
  }
  return buffer;
}

export function playGameSound(cue:Cue,volume=1,pitch=1) {
  const audio=context;
  if (muted || !output || audio?.state!=='running' || voices>=10) return;
  const now=audio.currentTime;
  if (now-(playedAt.get(cue)??-1)<.048) return;
  playedAt.set(cue,now);
  let buffer=buffers.get(cue);
  if (!buffer) {
    buffer=renderEffect(audio,cue);
    buffers.set(cue,buffer);
  }
  const source=audio.createBufferSource(), gain=audio.createGain();
  source.buffer=buffer;
  source.playbackRate.value=pitch;
  gain.gain.value=volume;
  source.connect(gain).connect(output);
  source.onended=()=>{voices--;source.disconnect();gain.disconnect();};
  voices++;
  source.start();
}

const powerCues:Record<PowerShape,Cue> = {
  orb:'energy',arc:'fire',circle:'energy',spikes:'strike',clock:'magic',shock:'slam',
  shield:'shield',vortex:'magic',meteor:'fire',spikeRing:'slam',
};

export function playPowerSound(shape:PowerShape) {
  playGameSound(powerCues[shape]);
}
