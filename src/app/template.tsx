"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: 0.4, clipPath: "inset(0 0 6% 0 round 0 0 1.2rem 1.2rem)" }}
      animate={{ opacity: 1, y: 0, rotate: 0, clipPath: "inset(0 0 0% 0 round 0)" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "top center" }}
    >
      {children}
    </motion.div>
  );
}
