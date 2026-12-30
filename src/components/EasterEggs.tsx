"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";
import { stormConfetti } from "@/lib/celebrate";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function EasterEggs() {
  const reduce = useReducedMotion();
  const [idleGift, setIdleGift] = useState(false);
  const timer = useRef<number>(0);
  const keys = useRef<string[]>([]);

  const storm = useCallback(() => {
    if (reduce) return;
    playSound("fireworks");
    void stormConfetti();
  }, [reduce]);

  const reset = useCallback(() => {
    setIdleGift(false);
    window.clearTimeout(timer.current);
    if (reduce) return;
    timer.current = window.setTimeout(() => setIdleGift(true), 30000);
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    reset();
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "touchstart"];
    let lastMove = 0;
    const onMove = () => {
      const now = performance.now();
      if (now - lastMove < 500) return;
      lastMove = now;
      reset();
    };
    const onKey = (e: KeyboardEvent) => {
      keys.current = [...keys.current, e.key].slice(-KONAMI.length);
      if (keys.current.join("|") === KONAMI.join("|")) {
        keys.current = [];
        storm();
      }
      reset();
    };
    const onStorm = () => storm();
    const onScroll = () => {
      const now = performance.now();
      if (now - lastMove < 500) return;
      lastMove = now;
      reset();
    };
    events.forEach((ev) => window.addEventListener(ev, reset as EventListener, { passive: true }));
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("giftnest:confetti-storm", onStorm as EventListener);
    return () => {
      window.clearTimeout(timer.current);
      events.forEach((ev) => window.removeEventListener(ev, reset as EventListener));
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("giftnest:confetti-storm", onStorm as EventListener);
    };
  }, [reduce, reset, storm]);

  return (
    <AnimatePresence>
      {idleGift && (
        <m.button
          type="button"
          aria-label="A little surprise gift"
          onClick={() => {
            playSound("pop");
            storm();
            setIdleGift(false);
            reset();
          }}
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.85 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="fixed bottom-5 right-5 z-[78] grid size-16 place-items-center rounded-full border-2 border-fg/70 bg-surface shadow-paper"
        >
          <span aria-hidden className={`relative block h-8 w-8 ${reduce ? "" : "float-y"}`}>
            <span className="absolute inset-x-0 bottom-0 mx-auto h-5 w-6 rounded-b-[4px] border-2 border-fg/70 bg-accent" />
            <span className="absolute inset-x-[-2px] bottom-[1.15rem] mx-auto h-2 w-7 rounded-[3px] border-2 border-fg/70 bg-accent2" />
            <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-accent2" />
            <span className="absolute left-1/2 top-0 h-3 w-4 -translate-x-[115%] rounded-full border-2 border-accent" />
            <span className="absolute left-1/2 top-0 h-3 w-4 translate-x-[15%] rounded-full border-2 border-accent" />
          </span>
        </m.button>
      )}
    </AnimatePresence>
  );
}
