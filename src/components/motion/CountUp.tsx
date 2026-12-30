"use client";
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CountUp({ to, from = 0, duration = 1.2, pad = 0 }: { to: number; from?: number; duration?: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? to : from);
  const [value, setValue] = useState(reduce ? to : from);

  useEffect(() => {
    const unsub = mv.on("change", (v) => setValue(Math.round(v)));
    return () => unsub();
  }, [mv]);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(mv, to, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduce, mv, to, duration]);

  return <span ref={ref} className="tabular-nums">{String(reduce ? to : value).padStart(pad, "0")}</span>;
}
