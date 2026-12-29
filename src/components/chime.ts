// A short rising chime made in the browser, so there is no audio file to load.
export function chime() {
  try {
    const a = new AudioContext();
    [523, 659, 784, 1047, 1319].forEach((hz, i) => {
      const o = a.createOscillator(), v = a.createGain(), t = a.currentTime + i * 0.11;
      o.type = "triangle"; o.frequency.value = hz;
      v.gain.setValueAtTime(0.15, t); v.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      o.connect(v).connect(a.destination); o.start(t); o.stop(t + 0.9);
    });
  } catch {}
}
