"use client";
import { motion, useReducedMotion } from "framer-motion";
import Parallax from "./Parallax";

export default function FloatingGiftBox({
  className = "",
  speed = 0.14,
  rotate = -8,
  scale = 1,
  delay = 0,
  label = "",
}: {
  className?: string;
  speed?: number;
  rotate?: number;
  scale?: number;
  delay?: number;
  label?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <Parallax speed={speed} className={`pointer-events-none absolute hidden select-none sm:block ${className}`}>
      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0, y: 24, rotate: rotate - 6, scale: scale * 0.86 }}
        animate={{ opacity: 1, y: 0, rotate, scale }}
        transition={{ type: "spring", stiffness: 120, damping: 16, delay }}
        className={reduce ? "" : "float-y"}
      >
        <div className="relative h-20 w-20 sm:h-24 sm:w-24" style={{ filter: "drop-shadow(0 12px 14px rgb(27 26 23 / .16))" }}>
          <div className="absolute bottom-0 left-1/2 h-[4.6rem] w-[5.7rem] -translate-x-1/2 rounded-b-[0.8rem] rounded-t-[0.2rem] border border-fg/10 bg-surface sm:h-[5.4rem] sm:w-[6.7rem]">
            <span aria-hidden className="dotted-paper absolute inset-0 rounded-[inherit] opacity-40" />
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-accent/85" />
            <span aria-hidden className="absolute inset-x-0 top-[1.1rem] h-3.5 bg-accent/85" />
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-accent2/90" />
          </div>
          <div className="absolute bottom-[4.15rem] left-1/2 h-4 w-[6.3rem] -translate-x-1/2 rounded-[0.45rem] border border-fg/10 bg-bg sm:bottom-[4.9rem] sm:w-[7.3rem]">
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-accent/85" />
          </div>
          <span aria-hidden className="absolute bottom-[5.1rem] left-1/2 block h-8 w-16 -translate-x-1/2 sm:bottom-[5.9rem]">
            <span aria-hidden className="absolute left-0 top-0 h-6 w-9 rounded-[100%] border-[6px] border-accent/90" style={{ transform: "rotate(-24deg)", transformOrigin: "right bottom" }} />
            <span aria-hidden className="absolute right-0 top-0 h-6 w-9 rounded-[100%] border-[6px] border-accent/90" style={{ transform: "rotate(24deg)", transformOrigin: "left bottom" }} />
            <span aria-hidden className="absolute left-1/2 top-2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-accent2" />
          </span>
        </div>
        {label && <span className="stamp stamp-flat mt-4 block w-max -rotate-2 bg-bg/80 text-[9px]">{label}</span>}
      </motion.div>
    </Parallax>
  );
}
