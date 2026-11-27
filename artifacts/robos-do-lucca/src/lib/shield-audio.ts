let context: AudioContext | undefined;

export function unlockShieldAudio() {
  try {
    const audio = context ??= new AudioContext();
    if (audio.state !== 'running') void audio.resume().catch(() => {});
  } catch {
    // The shield still works when audio is unavailable.
  }
}

export function playShieldAudio(impact: boolean) {
  const audio = context;
  if (!audio || audio.state !== 'running') return;
  const start = audio.currentTime;
  const notes = impact ? [560, 830] : [430, 645, 860];
  notes.forEach((frequency, index) => {
    const time = start + index * (impact ? .025 : .058);
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(.001, time);
    gain.gain.exponentialRampToValueAtTime(.075, time + .012);
    gain.gain.exponentialRampToValueAtTime(.001, time + .18);
    tone.connect(gain).connect(audio.destination);
    tone.onended = () => { tone.disconnect(); gain.disconnect(); };
    tone.start(time);
    tone.stop(time + .19);
  });
}
