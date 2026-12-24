// Gentle synthesized Web Audio API sound previews for Section 7.
// Zero external audio files, zero autoplay — only triggered on user click.

let sharedCtx: AudioContext | null = null;
let activeCleanup: (() => void) | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function stopCalmSound(): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function playPaperTurn(onEnd?: () => void): void {
  stopCalmSound();
  const ctx = getCtx();
  if (!ctx) {
    onEnd?.();
    return;
  }

  const duration = 0.42;
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    // Soft envelope shaping crisp paper brush
    const env = Math.sin(Math.PI * Math.pow(t, 0.72)) * (0.65 + 0.35 * Math.sin(t * 28));
    data[i] = (Math.random() * 2 - 1) * env * 0.28;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1600, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(3400, ctx.currentTime + duration * 0.6);
  filter.frequency.exponentialRampToValueAtTime(1900, ctx.currentTime + duration);
  filter.Q.value = 1.4;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.01, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();

  const timer = window.setTimeout(() => {
    activeCleanup = null;
    onEnd?.();
  }, duration * 1000 + 60);

  activeCleanup = () => {
    window.clearTimeout(timer);
    try {
      source.stop();
    } catch {
      // already stopped
    }
  };
}

export function playWellnessBell(onEnd?: () => void): void {
  stopCalmSound();
  const ctx = getCtx();
  if (!ctx) {
    onEnd?.();
    return;
  }

  const now = ctx.currentTime;
  const duration = 2.8;
  const partials = [
    { freq: 396, gain: 0.14, decay: 2.6 },
    { freq: 792, gain: 0.06, decay: 1.9 },
    { freq: 1188, gain: 0.028, decay: 1.3 },
  ];

  const nodes: OscillatorNode[] = [];
  partials.forEach((p) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.freq, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(p.gain, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
    nodes.push(osc);
  });

  const timer = window.setTimeout(() => {
    activeCleanup = null;
    onEnd?.();
  }, duration * 1000);

  activeCleanup = () => {
    window.clearTimeout(timer);
    nodes.forEach((n) => {
      try {
        n.stop();
      } catch {
        // already stopped
      }
    });
  };
}

export function playRiverBreeze(onEnd?: () => void): void {
  stopCalmSound();
  const ctx = getCtx();
  if (!ctx) {
    onEnd?.();
    return;
  }

  const duration = 3.5;
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);

  let lastOut = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    // Soft brown/pink drift for gentle river ambience
    data[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = data[i];
    data[i] *= 2.4;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(520, ctx.currentTime);
  filter.frequency.linearRampToValueAtTime(840, ctx.currentTime + duration * 0.5);
  filter.frequency.linearRampToValueAtTime(460, ctx.currentTime + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.24, ctx.currentTime + duration - 0.7);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();

  const timer = window.setTimeout(() => {
    activeCleanup = null;
    onEnd?.();
  }, duration * 1000);

  activeCleanup = () => {
    window.clearTimeout(timer);
    try {
      source.stop();
    } catch {
      // already stopped
    }
  };
}
