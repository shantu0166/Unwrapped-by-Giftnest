"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduce || sessionStorage.getItem("unwrap:seen")) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      sessionStorage.setItem("unwrap:seen", "1");
      setShow(false);
    }, 1600);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          aria-hidden
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-bg"
          style={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 0.68, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="dotted-paper absolute inset-0 opacity-50" />
          <motion.div
            aria-hidden
            className="absolute -bottom-40 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-accent2/35 blur-2xl"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.08, 1] }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          <div className="relative grid justify-items-center gap-3">
            <svg viewBox="0 0 220 150" className="h-36 w-56 overflow-visible">
              <motion.circle
                fill="#FFB627"
                initial={{ cx: 110, cy: 70, r: 0 }}
                animate={{ cx: [110, 110, 80], cy: [70, 66, 40], r: [0, 13, 0] }}
                transition={{ duration: 0.62, times: [0, 0.45, 1], ease: EASE }}
              />
              <motion.circle
                fill="#FFB627"
                initial={{ cx: 110, cy: 70, r: 0 }}
                animate={{ cx: [110, 110, 140], cy: [70, 66, 40], r: [0, 13, 0] }}
                transition={{ duration: 0.62, times: [0, 0.45, 1], ease: EASE }}
              />
              <motion.path
                d="M110 70 C 76 58, 58 22, 84 16 C 108 11, 116 48, 110 70 Z"
                fill="#FFB627"
                fillOpacity=".26"
                stroke="#FF4B3E"
                strokeWidth="7"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.48, ease: EASE }}
              />
              <motion.path
                d="M110 70 C 144 58, 162 22, 136 16 C 112 11, 104 48, 110 70 Z"
                fill="#FFB627"
                fillOpacity=".26"
                stroke="#FF4B3E"
                strokeWidth="7"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.54, ease: EASE }}
              />
              <motion.path
                d="M110 72 C 100 92, 86 102, 66 108"
                stroke="#FF4B3E"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.72, ease: EASE }}
              />
              <motion.path
                d="M110 72 C 120 92, 134 102, 154 108"
                stroke="#FFB627"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.76, ease: EASE }}
              />
              <motion.circle
                cx="110"
                cy="70"
                r="11"
                fill="#FF4B3E"
                stroke="#1B1A17"
                strokeOpacity=".15"
                style={{ transformOrigin: "110px 70px" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 15, delay: 0.88 }}
              />
            </svg>
            <motion.p
              className="font-display text-2xl font-semibold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.45, ease: EASE }}
            >
              GiftNest
            </motion.p>
            <motion.p
              className="text-[10px] font-bold uppercase tracking-[0.26em] text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.4 }}
            >
              tying the bow…
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
