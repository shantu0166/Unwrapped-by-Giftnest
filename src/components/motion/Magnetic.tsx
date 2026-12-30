"use client";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

export default function Magnetic({
  children,
  className = "",
  strength = 0.1,
  max = 10,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.5 });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    e.currentTarget.style.willChange = "transform";
    const r = e.currentTarget.getBoundingClientRect();
    x.set(Math.max(-max, Math.min(max, (e.clientX - (r.left + r.width / 2)) * strength)));
    y.set(Math.max(-max, Math.min(max, (e.clientY - (r.top + r.height / 2)) * strength)));
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.willChange = "";
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      onPointerMove={move}
      onPointerLeave={leave}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 20, mass: 0.6 }}
      style={reduce ? undefined : { x: sx, y: sy }}
      className={className}
    >
      {children}
    </m.div>
  );
}
