"use client";
import { m, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useSequence } from "@/lib/sequence";

const EASE = [0.16, 1, 0.3, 1] as const;

const variants: Record<string, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  },
  tape: {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 18, rotate: -1.4 },
    show: { opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0, rotate: 0 },
  },
  seal: {
    hidden: { opacity: 0, scale: 0.72, rotate: -14, y: 14 },
    show: { opacity: 1, scale: 1, rotate: 0, y: 0 },
  },
  card: {
    hidden: { opacity: 0, y: 38, rotate: -1.6 },
    show: { opacity: 1, y: 0, rotate: 0 },
  },
  liquid: {
    hidden: { opacity: 0, scale: 0.92, y: 30, clipPath: "inset(14% 10% 14% 10% round 46% 54% 44% 56%)" },
    show: { opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 0px)" },
  },
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
  sequenceDone = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: keyof typeof variants;
  sequenceDone?: boolean;
}) {
  const reduce = useReducedMotion();
  const sequence = useSequence();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12, margin: "0px 0px -8% 0px" });
  if (reduce) return <div className={className}>{children}</div>;

  const isSeal = variant === "seal";
  const transition = isSeal
    ? { type: "spring" as const, stiffness: 190, damping: 17, delay: delay / 1000 }
    : { duration: 0.8, ease: EASE, delay: delay / 1000 };

  if (sequence?.active) {
    if (sequence.skipEntry) return <div className={className}>{children}</div>;
    return (
      <m.div
        ref={ref}
        className={className}
        variants={variants[variant] ?? variants.rise}
        initial="hidden"
        animate={sequence.isAtLeast("enter") && inView ? "show" : "hidden"}
        transition={transition}
        onAnimationComplete={() => {
          if (sequenceDone && sequence.isAtLeast("enter")) sequence.completeStage("enter");
        }}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      variants={variants[variant] ?? variants.rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -8% 0px" }}
      transition={transition}
    >
      {children}
    </m.div>
  );
}
