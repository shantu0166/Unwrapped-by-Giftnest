"use client";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { isSequencePaused, useSequence } from "@/lib/sequence";

const SPARKLES = Array.from({ length: 9 }, (_, i) => ({
  left: `${(i * 17 + 7) % 94}%`,
  top: `${(i * 29 + 6) % 88}%`,
  size: i % 3 === 0 ? 13 : 8,
  duration: 6 + (i % 4) * 1.7,
  delay: -(i % 5) * 0.9,
  color: i % 2 ? "#FFB627" : "#FF4B3E",
}));

export default function BackgroundFX() {
  const reduce = useReducedMotion();
  const sequence = useSequence();
  const canAnimate = (!sequence?.active || sequence.isAtLeast("enter")) && !(sequence && isSequencePaused(sequence.stage));
  const { scrollYProgress } = useScroll();
  const ribbonA = useTransform(scrollYProgress, [0, 1], [-70, 110]);
  const ribbonB = useTransform(scrollYProgress, [0, 1], [90, -90]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-[1] overflow-hidden">
      <m.div
        className="absolute -left-40 top-[-12%] size-[34rem] rounded-full opacity-70"
        style={{ background: "radial-gradient(circle at 40% 40%, rgb(var(--accent2) / .42), transparent 68%)" }}
        animate={reduce || !canAnimate ? undefined : { x: [0, 46, -18, 0], y: [0, 32, -22, 0], scale: [1, 1.07, 0.96, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="absolute -right-32 top-[28%] size-[30rem] rounded-full opacity-60"
        style={{ background: "radial-gradient(circle at 50% 50%, rgb(var(--accent) / .26), transparent 68%)" }}
        animate={reduce || !canAnimate ? undefined : { x: [0, -42, 24, 0], y: [0, 26, -30, 0], scale: [1, 0.94, 1.08, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="absolute bottom-[-16%] left-[24%] hidden size-[32rem] rounded-full opacity-60 sm:block"
        style={{ background: "radial-gradient(circle at 50% 50%, rgb(var(--soft) / .75), transparent 68%)" }}
        animate={reduce || !canAnimate ? undefined : { x: [0, 34, -26, 0], y: [0, -22, 18, 0], scale: [1, 1.05, 0.97, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {SPARKLES.map((s, i) => (
        <m.span
          key={i}
          className={`absolute ${i > 4 ? "hidden sm:block" : ""}`}
          style={{ left: s.left, top: s.top, color: s.color }}
          animate={reduce || !canAnimate ? undefined : { y: [0, -18, 0], x: [0, i % 2 ? 7 : -7, 0], opacity: [0, 0.85, 0], rotate: [0, 45, 90], scale: [0.7, 1, 0.7] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="none">
            <path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" fill="currentColor" opacity=".7" />
          </svg>
        </m.span>
      ))}

      <m.div
        className="absolute -left-24 top-[34%] hidden w-[34rem] opacity-70 sm:block"
        style={{ y: reduce ? 0 : ribbonA }}
        animate={reduce || !canAnimate ? undefined : { rotate: [-2, 2, -2] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 520 180" fill="none" className="w-full">
          <path d="M-10 140 C 90 60, 180 170, 270 92 S 430 30, 540 96" stroke="rgb(var(--accent) / .14)" strokeWidth="22" strokeLinecap="round" />
          <path d="M-10 140 C 90 60, 180 170, 270 92 S 430 30, 540 96" stroke="rgb(var(--accent2) / .28)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
        </svg>
      </m.div>

      <m.div
        className="absolute -right-32 top-[58%] hidden w-[30rem] opacity-70 lg:block"
        style={{ y: reduce ? 0 : ribbonB }}
        animate={reduce || !canAnimate ? undefined : { rotate: [2, -2, 2] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 480 160" fill="none" className="w-full">
          <path d="M-10 40 C 100 120, 210 10, 320 88 S 430 150, 500 70" stroke="rgb(var(--soft) / .8)" strokeWidth="20" strokeLinecap="round" />
          <path d="M-10 40 C 100 120, 210 10, 320 88 S 430 150, 500 70" stroke="rgb(var(--accent) / .2)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      </m.div>
    </div>
  );
}
