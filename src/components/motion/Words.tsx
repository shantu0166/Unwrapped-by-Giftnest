"use client";
import { m, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Words({
  text,
  as = "span",
  className = "",
  delay = 0,
  trigger = "view",
  shimmer = true,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  trigger?: "load" | "view";
  shimmer?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = (m as unknown as Record<string, ElementType>)[as];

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
      className={`${className} ${shimmer ? "shimmer" : ""}`}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.028, delayChildren: delay } } }}
      {...animateProps}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, ci) => (
            <span key={ci} className="inline-block overflow-hidden pb-[0.09em] align-bottom">
              <m.span
                className="inline-block"
                variants={{
                  hidden: { y: "112%", rotate: 4, opacity: 0 },
                  show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.75, ease: EASE } },
                }}
              >
                {ch}
              </m.span>
            </span>
          ))}
          {i < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
