"use client";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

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
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: keyof typeof variants;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const isSeal = variant === "seal";
  return (
    <motion.div
      className={className}
      variants={variants[variant] ?? variants.rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -8% 0px" }}
      transition={
        isSeal
          ? { type: "spring", stiffness: 190, damping: 17, delay: delay / 1000 }
          : { duration: 0.8, ease: EASE, delay: delay / 1000 }
      }
    >
      {children}
    </motion.div>
  );
}
