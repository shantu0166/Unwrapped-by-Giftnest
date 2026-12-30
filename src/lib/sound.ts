"use client";

export type SoundName = "tick" | "paper" | "swish" | "pop" | "chime" | "fireworks";

const STORAGE_KEY = "giftnest:sound";
const listeners = new Set<(on: boolean) => void>();
let enabled = false;
let ctx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let initialized = false;

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readStored() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function getSoundEnabled() {
  if (!initialized && typeof window !== "undefined") {
    initialized = true;
    enabled = readStored();
  }
  return enabled;
}

export function setSoundEnabled(on: boolean) {
  initialized = true;
  enabled = on;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
    } catch {
      /* storage unavailable */
    }
  }
  if (on) void unlockAudio();
  listeners.forEach((fn) => fn(on));
}

export function subscribeSound(fn: (on: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      ctx = new Ctor();
    } catch {
      return null;
    }
  }
  return ctx;
}

export async function unlockAudio() {
  if (typeof window === "undefined" || reducedMotion()) return;
  const c = getCtx();
  if (c && c.state === "suspended") {
    try {
      await c.resume();
    } catch {
      /* wait for a gesture */
    }
  }
}

function noise(c: AudioContext) {
  if (!noiseBuffer) {
    const len = Math.floor(c.sampleRate * 1.2);
    noiseBuffer = c.createBuffer(1, len, c.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  return src;
}

function tone(c: AudioContext, opts: { freq: number; to?: number; type?: OscillatorType; dur: number; gain: number; delay?: number }) {
  const t = c.currentTime + (opts.delay ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = opts.type ?? "sine";
  osc.frequency.setValueAtTime(opts.freq, t);
  if (opts.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.to), t + opts.dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, opts.gain), t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + opts.dur + 0.02);
}

function burst(c: AudioContext, opts: { dur: number; gain: number; filter: BiquadFilterType; freq: number; to?: number; q?: number; delay?: number }) {
  const t = c.currentTime + (opts.delay ?? 0);
  const src = noise(c);
  const filter = c.createBiquadFilter();
  filter.type = opts.filter;
  filter.frequency.setValueAtTime(opts.freq, t);
  if (opts.to) filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.to), t + opts.dur);
  filter.Q.value = opts.q ?? 0.8;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, opts.gain), t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
  src.connect(filter).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + opts.dur + 0.02);
}

export function playSound(name: SoundName) {
  if (typeof window === "undefined" || reducedMotion() || !getSoundEnabled()) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === "suspended") void c.resume();
  try {
    switch (name) {
      case "tick":
        tone(c, { freq: 920, to: 760, type: "triangle", dur: 0.045, gain: 0.035 });
        break;
      case "paper":
        burst(c, { dur: 0.09, gain: 0.045, filter: "highpass", freq: 1400, q: 0.5 });
        break;
      case "swish":
        burst(c, { dur: 0.34, gain: 0.08, filter: "bandpass", freq: 500, to: 2400, q: 1.4 });
        tone(c, { freq: 320, to: 620, type: "sine", dur: 0.24, gain: 0.03 });
        break;
      case "pop":
        tone(c, { freq: 460, to: 120, type: "sine", dur: 0.16, gain: 0.12 });
        burst(c, { dur: 0.12, gain: 0.07, filter: "highpass", freq: 900 });
        break;
      case "chime":
        [880, 1108.73, 1318.51].forEach((f, i) => tone(c, { freq: f, type: "sine", dur: 0.5, gain: 0.055 - i * 0.008, delay: i * 0.09 }));
        break;
      case "fireworks":
        tone(c, { freq: 130, to: 42, type: "sine", dur: 0.5, gain: 0.16 });
        burst(c, { dur: 0.9, gain: 0.12, filter: "lowpass", freq: 2600, to: 400, q: 0.7, delay: 0.08 });
        burst(c, { dur: 0.55, gain: 0.06, filter: "highpass", freq: 3200, q: 0.5, delay: 0.22 });
        break;
    }
  } catch {
    /* audio unavailable */
  }
}
