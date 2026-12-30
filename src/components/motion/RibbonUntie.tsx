"use client";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RibbonUntie({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center ${className}`}>
      <svg viewBox="0 0 220 120" className="h-28 w-56 overflow-visible sm:h-32 sm:w-64" fill="none">
        <motion.path
          d="M110 52 C 82 18, 34 16, 42 48 C 48 70, 86 64, 110 52"
          stroke="rgb(var(--accent))"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ rotate: -8, scale: 1, opacity: 0 }}
          animate={{ rotate: [-8, 4, 0, -52, -76], x: [0, 0, 0, -16, -34], y: [0, 0, 0, 6, 18], scale: [0.94, 1, 1, 0.9, 0.82], opacity: [0, 1, 1, 0.75, 0] }}
          transition={{ duration: 2.4, times: [0, 0.16, 0.42, 0.72, 1], ease: EASE, delay: 0.55 }}
          style={{ transformOrigin: "110px 52px" }}
        />
        <motion.path
          d="M110 52 C 138 18, 186 16, 178 48 C 172 70, 134 64, 110 52"
          stroke="rgb(var(--accent))"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ rotate: 8, scale: 1, opacity: 0 }}
          animate={{ rotate: [8, -4, 0, 52, 76], x: [0, 0, 0, 16, 34], y: [0, 0, 0, 6, 18], scale: [0.94, 1, 1, 0.9, 0.82], opacity: [0, 1, 1, 0.75, 0] }}
          transition={{ duration: 2.4, times: [0, 0.16, 0.42, 0.72, 1], ease: EASE, delay: 0.55 }}
          style={{ transformOrigin: "110px 52px" }}
        />
        <motion.path
          d="M108 52 C 96 74, 78 92, 62 108"
          stroke="rgb(var(--accent2))"
          strokeWidth="7"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], y: [0, 0, 18], rotate: [0, 0, -24], opacity: [0, 1, 0] }}
          transition={{ duration: 2.1, times: [0, 0.45, 1], ease: EASE, delay: 0.5 }}
          style={{ transformOrigin: "108px 52px" }}
        />
        <motion.path
          d="M112 52 C 124 74, 142 92, 158 108"
          stroke="rgb(var(--accent2))"
          strokeWidth="7"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], y: [0, 0, 18], rotate: [0, 0, 24], opacity: [0, 1, 0] }}
          transition={{ duration: 2.1, times: [0, 0.45, 1], ease: EASE, delay: 0.5 }}
          style={{ transformOrigin: "112px 52px" }}
        />
        <motion.circle
          cx="110"
          cy="52"
          r="11"
          fill="rgb(var(--accent2))"
          stroke="rgb(var(--fg) / .18)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 1, 0], rotate: [0, 0, 0, 140], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.2, 0.5, 1], ease: EASE, delay: 0.55 }}
          style={{ transformOrigin: "110px 52px" }}
        />
      </svg>
    </div>
  );
}
