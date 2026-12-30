type ConfettiOptions = {
  particleCount?: number;
  spread?: number;
  startVelocity?: number;
  ticks?: number;
  gravity?: number;
  scalar?: number;
  colors?: string[];
  origin?: { x?: number; y?: number };
  angle?: number;
  drift?: number;
  flat?: boolean;
  disableForReducedMotion?: boolean;
};

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

async function fire(options: ConfettiOptions) {
  const confetti = (await import("canvas-confetti")).default;
  confetti({ disableForReducedMotion: true, ...options });
}

export async function burstConfetti(colors: string[]) {
  if (typeof window === "undefined" || reduced()) return;
  await fire({ particleCount: 70, spread: 78, startVelocity: 42, ticks: 220, gravity: 0.9, scalar: 0.95, colors, origin: { x: 0.5, y: 0.62 } });
  await fire({ particleCount: 34, spread: 120, startVelocity: 28, ticks: 180, scalar: 0.8, colors, origin: { x: 0.5, y: 0.6 } });
}

export async function stormConfetti(colors: string[] = ["#FF4B3E", "#FFB627", "#BFD8B8", "#F6EFE4"], durationMs = 2400) {
  if (typeof window === "undefined" || reduced()) return;
  const confetti = (await import("canvas-confetti")).default;
  const end = Date.now() + durationMs;
  const base = { disableForReducedMotion: true, colors, ticks: 200, gravity: 0.95, scalar: 1 };
  const side = () => {
    if (Date.now() > end || document.hidden) return;
    confetti({ ...base, particleCount: 42, angle: 60, spread: 68, origin: { x: 0, y: 0.72 }, startVelocity: 52 });
    confetti({ ...base, particleCount: 42, angle: 120, spread: 68, origin: { x: 1, y: 0.72 }, startVelocity: 52 });
    confetti({ ...base, particleCount: 26, spread: 360, origin: { x: 0.2 + Math.random() * 0.6, y: 0.15 + Math.random() * 0.35 }, startVelocity: 30 });
    window.setTimeout(side, 220);
  };
  side();
}

export async function fireworks(colors: string[], durationMs = 2200) {
  if (typeof window === "undefined" || reduced()) return;
  const confetti = (await import("canvas-confetti")).default;
  const end = Date.now() + durationMs;
  const defaults = { disableForReducedMotion: true, colors, ticks: 170, gravity: 0.9, scalar: 0.9 };
  confetti({ ...defaults, particleCount: 110, spread: 92, startVelocity: 46, origin: { x: 0.5, y: 0.58 } });
  const launch = () => {
    if (Date.now() > end || document.hidden) return;
    const x = 0.12 + Math.random() * 0.76;
    const y = 0.12 + Math.random() * 0.42;
    confetti({ ...defaults, particleCount: 26 + Math.floor(Math.random() * 16), spread: 360, startVelocity: 24 + Math.random() * 12, origin: { x, y } });
    if (Math.random() > 0.55) {
      confetti({ ...defaults, particleCount: 14, spread: 360, startVelocity: 18, scalar: 0.7, origin: { x: 0.15 + Math.random() * 0.7, y: 0.1 + Math.random() * 0.35 } });
    }
    window.setTimeout(launch, 210 + Math.random() * 160);
  };
  launch();
}
