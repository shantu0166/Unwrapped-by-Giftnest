"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const fortunes = ["A trip you keep postponing finally happens.", "Good news arrives on an ordinary Tuesday.", "Someone will thank you when you least expect it.", "You'll get really good at something new.", "An old friend comes back into your week.", "Your hard work gets noticed by the right person.", "More laughing at the dinner table this year.", "A small idea of yours turns out to be a big one."];

export default function Fortune({ seed }: { seed: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const strokes = useRef(0);
  const text = fortunes[[...seed].reduce((a, ch) => a + ch.charCodeAt(0), 0) % fortunes.length];

  useEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d")!;
    const f = g.createLinearGradient(0, 0, 300, 100);
    f.addColorStop(0, "#FF4B3E"); f.addColorStop(0.55, "#FFB627"); f.addColorStop(1, "#BFD8B8");
    g.fillStyle = f; g.fillRect(0, 0, 300, 100);
    g.fillStyle = "#1B1A17"; g.font = "bold 17px sans-serif"; g.textAlign = "center";
    g.fillText("Scratch for your 2027 fortune", 150, 56);
  }, []);

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && !e.buttons) return;
    const cv = e.currentTarget, r = cv.getBoundingClientRect(), g = cv.getContext("2d")!;
    g.globalCompositeOperation = "destination-out";
    g.beginPath(); g.arc(((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 100, 20, 0, 7); g.fill();
    if (++strokes.current > 28) setDone(true);
  };

  return (
    <div className="mt-8">
      <div className="paper-inner relative mx-auto aspect-[3/1] w-full overflow-hidden rounded-[1.1rem]">
        <p aria-hidden={!done} className="grid h-full place-items-center px-4 font-display text-lg font-semibold leading-tight">{text}</p>
        <canvas ref={ref} width={300} height={100} onPointerMove={scratch} onPointerDown={scratch} className={`absolute inset-0 size-full touch-none transition-opacity duration-500 ${done ? "pointer-events-none opacity-0" : ""}`} />
      </div>
      {!done && <button type="button" onClick={() => setDone(true)} className="mt-1 inline-flex min-h-11 w-full items-center justify-center text-sm text-muted underline decoration-dashed underline-offset-4 transition-colors hover:text-accent">Reveal without scratching</button>}
    </div>
  );
}
