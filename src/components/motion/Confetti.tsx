"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { Theme } from "@/config/themes";

const shapes = {
  dot: "rounded-full",
  strip: "rounded-[2px]",
  petal: "rounded-[100%_2px_100%_2px]",
  sparkle: "rotate-45 rounded-[2px]",
};

export default function Confetti({
  colors,
  shape,
  count = 46,
  delay = 0.55,
}: {
  colors: string[];
  shape: Theme["shape"];
  count?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + (i % 3) * 0.2;
        const r = 80 + ((i * 53) % 130);
        const w = shape === "dot" ? 8 + (i % 2) * 4 : shape === "petal" ? 9 + (i % 3) * 2 : 7 + (i % 3) * 2;
        const h = shape === "dot" ? w : shape === "petal" ? 16 : 16 + (i % 3) * 5;
        return (
          <motion.span
            key={i}
            className={`absolute left-1/2 top-1/2 ${shapes[shape]}`}
            style={{ width: w, height: h, background: colors[i % colors.length], border: "1px solid rgb(27 26 23 / .08)" }}
            initial={{ x: 0, y: 10, opacity: 0, rotate: 0, scale: 0.4 }}
            animate={{
              x: [0, Math.cos(a) * r * 0.7, Math.cos(a) * r + Math.cos(a) * 30],
              y: [10, Math.sin(a) * r - 90, Math.sin(a) * r + 110 + (i % 5) * 14],
              opacity: [0, 1, 1, 0],
              rotate: [0, (i % 2 ? 1 : -1) * (180 + (i * 37) % 260), (i % 2 ? 1 : -1) * (360 + (i * 47) % 320)],
              scale: [0.4, 1, 1],
            }}
            transition={{ duration: 2, delay: delay + (i % 6) * 0.025, ease: [0.16, 0.7, 0.3, 1], times: [0, 0.28, 1] }}
          />
        );
      })}
    </div>
  );
}
