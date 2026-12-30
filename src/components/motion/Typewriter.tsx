"use client";
import { m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Typewriter({
  text,
  speed = 28,
  className = "",
  start = true,
  onDone,
}: {
  text: string;
  speed?: number;
  className?: string;
  start?: boolean;
  onDone?: () => void;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? text.length : 0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (reduce) {
      setShown(text.length);
      onDoneRef.current?.();
      return;
    }
    if (!start) {
      setShown(0);
      return;
    }
    setShown(0);
    let i = 0;
    let timer: number;
    const first = window.setTimeout(function step() {
      i += 1;
      setShown(i);
      if (i < text.length) timer = window.setTimeout(step, speed);
      else onDoneRef.current?.();
    }, 260);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(timer);
    };
  }, [text, speed, reduce, start]);

  const done = shown >= text.length;

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden>{text.slice(0, shown)}</span>
      {!done && !reduce && start && <m.span aria-hidden className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-accent" animate={{ opacity: [1, 0.15, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />}
    </p>
  );
}
