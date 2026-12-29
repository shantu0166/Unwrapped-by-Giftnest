"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const RIBBON = "M34 0 C 8 80, 58 160, 34 240 S 8 400, 34 480 S 58 560, 34 620";

export default function RibbonScroll() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent"
        style={{ scaleX: reduce ? 1 : draw }}
      />
      <div aria-hidden className="pointer-events-none fixed right-2 top-0 z-40 hidden h-screen w-16 md:block lg:right-5">
        <svg viewBox="0 0 68 620" preserveAspectRatio="none" className="h-full w-full overflow-visible" fill="none">
          <path d={RIBBON} stroke="#1B1A17" strokeOpacity=".1" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
          {reduce ? (
            <path d={RIBBON} stroke="#FF4B3E" strokeWidth="7" strokeLinecap="round" />
          ) : (
            <motion.path
              d={RIBBON}
              stroke="#FF4B3E"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ pathLength: draw }}
            />
          )}
          <motion.path
            d={RIBBON}
            stroke="#FFB627"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 14"
            style={reduce ? undefined : { pathLength: draw }}
          />
        </svg>
      </div>
    </>
  );
}
