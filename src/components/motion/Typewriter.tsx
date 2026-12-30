"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 28, className = "" }: { text: string; speed?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) {
      setShown(text.length);
      return;
    }
    setShown(0);
    let i = 0;
    let timer: number;
    const start = window.setTimeout(function step() {
      i += 1;
      setShown(i);
      if (i < text.length) timer = window.setTimeout(step, speed);
    }, 260);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(timer);
    };
  }, [text, speed, reduce]);

  const done = shown >= text.length;

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden>{text.slice(0, shown)}</span>
      {!done && !reduce && <motion.span aria-hidden className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-accent" animate={{ opacity: [1, 0.15, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />}
    </p>
  );
}
