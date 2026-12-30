"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSequence } from "@/lib/sequence";
import { playSound } from "@/lib/sound";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Preloader() {
  const reduce = useReducedMotion();
  const sequence = useSequence();
  const [show, setShow] = useState(true);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem("unwrap:seen"));
    } catch {
      seen = false;
    }
    if (reduce || seen) {
      setSkipped(true);
      setShow(false);
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    playSound("swish");
    const skipIntro = () => {
      setSkipped(true);
      setShow(false);
    };
    window.addEventListener("giftnest:skip-intro", skipIntro);
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem("unwrap:seen", "1");
      } catch {
        /* storage unavailable */
      }
      setShow(false);
    }, 1850);
    return () => {
      window.removeEventListener("giftnest:skip-intro", skipIntro);
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [reduce]);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  if (skipped) return null;

  return (
    <AnimatePresence
      onExitComplete={() => {
        window.dispatchEvent(new Event("giftnest:preloader-done"));
        sequence?.completeStage("intro");
      }}
    >
      {show && (
        <m.div
          key="preloader"
          aria-hidden
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-bg"
          exit={{ opacity: 0, scale: 1.035 }}
          transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="dotted-paper absolute inset-0 opacity-50" />
          <m.div
            aria-hidden
            className="absolute -bottom-40 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-accent2/35 blur-2xl"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.08, 1] }}
            transition={{ duration: 1.2, ease: EASE }}
          />

          <m.div
            aria-hidden
            className="absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 bg-accent shadow-[0_10px_28px_rgb(27_26_23_/_0.18)] sm:h-20"
            initial={{ x: "-110%" }}
            animate={{ x: ["-110%", "0%", "0%", "115%"] }}
            transition={{ duration: 1.75, times: [0, 0.28, 0.64, 1], ease: EASE }}
          >
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-accent2/90" />
            <span className="absolute inset-x-0 top-1/2 h-[10px] -translate-y-1/2 bg-accent2/25" />
          </m.div>
          <m.div
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 bg-accent shadow-[10px_0_28px_rgb(27_26_23_/_0.18)] sm:w-20"
            initial={{ y: "-110%" }}
            animate={{ y: ["-110%", "0%", "0%", "115%"] }}
            transition={{ duration: 1.75, times: [0, 0.28, 0.64, 1], ease: EASE }}
          >
            <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-accent2/90" />
            <span className="absolute inset-y-0 left-1/2 w-[10px] -translate-x-1/2 bg-accent2/25" />
          </m.div>

          <m.div
            className="relative grid justify-items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -8] }}
            transition={{ duration: 1.7, times: [0, 0.22, 0.72, 1], ease: EASE }}
          >
            <svg viewBox="0 0 220 150" className="h-36 w-56 overflow-visible">
              <m.g
                initial={{ scale: 0.4, rotate: -8, opacity: 0 }}
                animate={{ scale: [0.4, 1, 1, 1.15], rotate: [-8, 0, 0, 18], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.6, times: [0, 0.28, 0.64, 1], ease: EASE }}
                style={{ transformOrigin: "110px 70px" }}
              >
                <m.path
                  d="M110 70 C 76 58, 58 22, 84 16 C 108 11, 116 48, 110 70 Z"
                  fill="#FFB627"
                  fillOpacity=".26"
                  stroke="#FF4B3E"
                  strokeWidth="7"
                  strokeLinejoin="round"
                  initial={{ rotate: -12 }}
                  animate={{ rotate: [0, 0, 0, -42] }}
                  transition={{ duration: 1.5, times: [0, 0.35, 0.64, 1], ease: EASE }}
                  style={{ transformOrigin: "110px 70px" }}
                />
                <m.path
                  d="M110 70 C 144 58, 162 22, 136 16 C 112 11, 104 48, 110 70 Z"
                  fill="#FFB627"
                  fillOpacity=".26"
                  stroke="#FF4B3E"
                  strokeWidth="7"
                  strokeLinejoin="round"
                  initial={{ rotate: 12 }}
                  animate={{ rotate: [0, 0, 0, 42] }}
                  transition={{ duration: 1.5, times: [0, 0.35, 0.64, 1], ease: EASE }}
                  style={{ transformOrigin: "110px 70px" }}
                />
                <path d="M110 72 C 100 92, 86 102, 66 108" stroke="#FF4B3E" strokeWidth="7" strokeLinecap="round" fill="none" />
                <path d="M110 72 C 120 92, 134 102, 154 108" stroke="#FFB627" strokeWidth="7" strokeLinecap="round" fill="none" />
                <circle cx="110" cy="70" r="11" fill="#FF4B3E" stroke="#1B1A17" strokeOpacity=".15" />
              </m.g>
            </svg>
            <p className="font-display text-2xl font-semibold">GiftNest</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-muted">wrapping your screen…</p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
