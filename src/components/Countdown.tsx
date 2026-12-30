"use client";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fireworks } from "@/lib/celebrate";
import { playSound } from "@/lib/sound";
import { parseEventInstant } from "@/lib/time";

const DEFAULT_COLORS = ["#FF4B3E", "#FFB627", "#BFD8B8", "#F6EFE4"];

function FlipCard({ label, value, reduce }: { label: string; value: string; reduce: boolean }) {
  return (
    <div className="paper-inner relative min-w-[4.2rem] overflow-hidden rounded-[0.85rem] px-3 py-3 text-center [perspective:600px]">
      <div className="relative h-[1.9rem] [transform-style:preserve-3d]">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.div
            key={value}
            initial={reduce ? false : { rotateX: -88, y: -4, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={reduce ? undefined : { rotateX: 88, y: 4, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 font-display text-3xl font-semibold leading-none tabular-nums text-accent [transform-origin:center]"
          >
            {value}
          </m.div>
        </AnimatePresence>
      </div>
      <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{label}</div>
    </div>
  );
}

export type CountdownProps = {
  target?: string | number | Date;
  doneTitle?: string;
  doneSubtitle?: string;
  title?: string;
  colors?: string[];
  labels?: readonly [string, string, string, string];
  tickSound?: boolean;
  celebrate?: boolean;
  onComplete?: () => void;
  onTick?: (remainingMs: number) => void;
  className?: string;
};

export default function Countdown({
  target,
  doneTitle,
  doneSubtitle,
  title,
  colors = DEFAULT_COLORS,
  labels = ["days", "hours", "minutes", "seconds"],
  tickSound = true,
  celebrate = true,
  onComplete,
  onTick,
  className = "",
}: CountdownProps) {
  const targetMs = target === undefined ? Number.NaN : parseEventInstant(target);
  const [left, setLeft] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "120px 0px" });
  const completed = useRef(false);
  const lastSecond = useRef<number | null>(null);
  const callbacks = useRef({ onComplete, onTick });
  callbacks.current = { onComplete, onTick };

  useEffect(() => {
    if (!inView) return;
    if (!Number.isFinite(targetMs)) {
      setLeft(0);
      return;
    }
    const run = () => {
      const remaining = Math.max(0, targetMs - Date.now());
      setLeft(remaining);
      callbacks.current.onTick?.(remaining);
      const secs = Math.ceil(remaining / 1000);
      if (tickSound && secs > 0 && lastSecond.current !== null && secs !== lastSecond.current) playSound("tick");
      lastSecond.current = secs;
    };
    run();
    const id = window.setInterval(run, 1000);
    return () => window.clearInterval(id);
  }, [targetMs, tickSound, inView]);

  useEffect(() => {
    if (left !== 0 || completed.current) return;
    completed.current = true;
    callbacks.current.onComplete?.();
    if (celebrate && !reduce) {
      void fireworks(colors);
      playSound("fireworks");
    }
  }, [left, reduce, celebrate, colors]);

  if (left === null) return <div ref={rootRef} className={className || "h-24"} />;

  const heading = doneTitle ?? "Happy New Year";
  const sub = doneSubtitle ?? "2027 is here · celebrate warmly";

  if (!left) {
    return (
      <m.div
        ref={rootRef}
        initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 16 }}
        className={`inline-flex flex-col gap-1 ${className}`}
        role="status"
      >
        <span className="font-display text-4xl font-semibold text-accent sm:text-5xl">{heading}</span>
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted">{sub}</span>
      </m.div>
    );
  }

  const s = Math.floor(left / 1000);
  const parts = [
    [labels[0], Math.floor(s / 86400)],
    [labels[1], Math.floor(s / 3600) % 24],
    [labels[2], Math.floor(s / 60) % 60],
    [labels[3], s % 60],
  ] as const;

  return (
    <div ref={rootRef} className={className}>
      <div aria-label={title ?? "Countdown"} className="flex flex-wrap gap-2.5 sm:gap-3">
        {parts.map(([label, v]) => (
          <FlipCard key={label} label={label} value={String(v).padStart(2, "0")} reduce={Boolean(reduce)} />
        ))}
      </div>
    </div>
  );
}
