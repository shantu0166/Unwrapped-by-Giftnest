"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Words({
  text,
  as = "span",
  className = "",
  delay = 0,
  trigger = "view",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  trigger?: "load" | "view";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const words = text.split(/\s+/).filter(Boolean);
  const animateProps =
    trigger === "load"
      ? { initial: "hidden" as const, animate: "show" as const }
      : { initial: "hidden" as const, whileInView: "show" as const, viewport: { once: true, amount: 0.4 } };

  return (
    <Tag
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      {...animateProps}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.09em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "112%", rotate: 3, opacity: 0 },
              show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
