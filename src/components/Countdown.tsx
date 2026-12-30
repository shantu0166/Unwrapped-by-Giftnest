"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fireworks } from "@/lib/celebrate";

const TARGET = Date.UTC(2026, 11, 31, 18, 30, 0);
const COLORS = ["#FF4B3E", "#FFB627", "#BFD8B8", "#F6EFE4"];

function FlipCard({ label, value, reduce }: { label: string; value: string; reduce: boolean }) {
  return (
    <div className="paper-inner relative min-w-[4.2rem] overflow-hidden rounded-[0.85rem] px-3 py-3 text-center [perspective:600px]">
      <div className="relative h-[1.9rem] [transform-style:preserve-3d]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={value}
            initial={reduce ? false : { rotateX: -88, y: -4, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={reduce ? undefined : { rotateX: 88, y: 4, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 font-display text-3xl font-semibold leading-none tabular-nums text-accent [transform-origin:center]"
          >
            {value}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{label}</div>
    </div>
  );
}

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const celebrated = useRef(false);

  useEffect(() => {
    const run = () => setLeft(Math.max(0, TARGET - Date.now()));
    run();
    const id = window.setInterval(run, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (left !== 0 || celebrated.current) return;
    celebrated.current = true;
    if (!reduce) void fireworks(COLORS);
  }, [left, reduce]);

  if (left === null) return <div className="h-24" />;

  if (!left) {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 16 }}
        className="inline-flex flex-col gap-1"
        role="status"
      >
        <span className="font-display text-4xl font-semibold text-accent sm:text-5xl">Happy New Year</span>
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted">2027 is here · celebrate warmly</span>
      </motion.div>
    );
  }

  const s = Math.floor(left / 1000);
  const parts = [
    ["days", Math.floor(s / 86400)],
    ["hours", Math.floor(s / 3600) % 24],
    ["minutes", Math.floor(s / 60) % 60],
    ["seconds", s % 60],
  ] as const;

  return (
    <div aria-label="Time left until New Year 2027 in India Standard Time" className="flex flex-wrap gap-2.5 sm:gap-3">
      {parts.map(([label, v]) => (
        <FlipCard key={label} label={label} value={String(v).padStart(2, "0")} reduce={Boolean(reduce)} />
      ))}
    </div>
  );
}
