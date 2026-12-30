"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useSequence } from "@/lib/sequence";
import Typewriter from "./motion/Typewriter";

const W = 600;
const H = 200;

export default function ScratchMessage({ text, seed }: { text: string; seed: string }) {
  const sequence = useSequence();
  const ref = useRef<HTMLCanvasElement>(null);
  const strokes = useRef(0);
  const [done, setDone] = useState(false);
  const typewriterStarted = !sequence?.active || sequence.isAtLeast("extras");

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;
    const style = getComputedStyle(cv);
    const accent = style.getPropertyValue("--accent").trim() || "255 75 62";
    const accent2 = style.getPropertyValue("--accent2").trim() || "255 182 39";
    const soft = style.getPropertyValue("--soft").trim() || "191 216 184";
    const f = g.createLinearGradient(0, 0, W, H);
    f.addColorStop(0, `rgb(${accent})`);
    f.addColorStop(0.55, `rgb(${accent2})`);
    f.addColorStop(1, `rgb(${soft})`);
    g.fillStyle = f;
    g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(255,250,243,0.16)";
    const off = [...seed].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 60;
    for (let i = 0; i < 18; i++) {
      g.beginPath();
      g.arc((i * 97 + off * 3) % W, ((i * 53 + off) % H), 12 + ((i + off) % 16), 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#1B1A17";
    g.textAlign = "center";
    g.font = "600 28px Georgia, serif";
    g.fillText("Scratch to reveal the message", W / 2, H / 2 - 8);
    g.font = "600 14px sans-serif";
    g.fillStyle = "rgba(27,26,23,0.72)";
    g.fillText("a note wrapped just for you", W / 2, H / 2 + 24);
  }, [seed]);

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (done) return;
    if (e.pointerType === "mouse" && !e.buttons) return;
    const cv = e.currentTarget;
    const r = cv.getBoundingClientRect();
    const g = cv.getContext("2d");
    if (!g) return;
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.arc(((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H, 34, 0, 7);
    g.fill();
    if (++strokes.current > 24) setDone(true);
  };

  return (
    <div className="mx-auto mt-4 w-full text-left">
      <div className="paper-inner relative min-h-[11.5rem] w-full overflow-hidden rounded-[1rem] px-4 py-4">
        <Typewriter
          text={text}
          start={typewriterStarted}
          onDone={() => {
            if (sequence?.active && sequence.stage === "extras") sequence.completeStage("extras");
          }}
          className="font-display text-base leading-relaxed"
        />
        <canvas
          ref={ref}
          width={W}
          height={H}
          onPointerMove={scratch}
          onPointerDown={scratch}
          aria-hidden
          className={`absolute inset-0 size-full touch-none rounded-[1rem] transition-opacity duration-500 ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}
        />
      </div>
      {!done && (
        <button
          type="button"
          onClick={() => setDone(true)}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center text-center text-xs text-muted underline decoration-dashed underline-offset-4 transition-colors hover:text-accent"
        >
          Reveal without scratching
        </button>
      )}
    </div>
  );
}
