"use client";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";

const clean = (w: string) => w.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

export default function ProximityHeading({
  lines,
  accentWords = [],
  className = "",
  as = "h1",
}: {
  lines: string[];
  accentWords?: string[];
  className?: string;
  as?: "h1" | "h2";
}) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLHeadingElement>(null);
  const accents = useMemo(() => new Set(accentWords.map(clean)), [accentWords]);
  const Tag = as;

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-pchar]"));
    if (!nodes.length) return;

    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    const R = 150;

    const clear = () => {
      for (const el of nodes) {
        el.style.transform = "";
        el.style.color = "";
      }
    };

    const update = () => {
      raf = 0;
      if (!pointer.active) {
        clear();
        return;
      }
      const bounds = root.getBoundingClientRect();
      if (
        pointer.x < bounds.left - R ||
        pointer.x > bounds.right + R ||
        pointer.y < bounds.top - R ||
        pointer.y > bounds.bottom + R
      ) {
        clear();
        return;
      }
      for (const el of nodes) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - pointer.x;
        const dy = cy - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < R) {
          const s = Math.pow(1 - d / R, 1.4);
          const ang = Math.atan2(dy, dx);
          el.style.transform = `translate3d(${(Math.cos(ang) * s * 14).toFixed(2)}px, ${(Math.sin(ang) * s * 12 - s * 6).toFixed(2)}px, 0) rotate(${(Math.cos(ang) * s * 7).toFixed(2)}deg) scale(${(1 + s * 0.16).toFixed(3)})`;
          if (!el.dataset.accent) el.style.color = `rgb(var(--accent) / ${Math.min(1, s * 1.45).toFixed(2)})`;
        } else {
          el.style.transform = "";
          if (!el.dataset.accent) el.style.color = "";
        }
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      schedule();
    };
    const onLeave = () => {
      pointer.active = false;
      schedule();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [reduce, lines]);

  let idx = 0;

  return (
    <Tag ref={rootRef} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} className="block" aria-hidden>
            {words.map((word, wi) => {
              const accented = accents.has(clean(word));
              return (
                <span key={`${word}-${wi}`} className={`inline-block whitespace-nowrap ${accented ? "squiggle text-accent" : ""}`}>
                  {Array.from(word).map((ch, ci) => {
                    const i = idx++;
                    return (
                      <span key={ci} className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
                        <span
                          data-pchar={i}
                          data-accent={accented ? "1" : undefined}
                          className="char-in inline-block"
                          style={{ animationDelay: `${Math.min(i * 30, 900)}ms` }}
                        >
                          {ch}
                        </span>
                      </span>
                    );
                  })}
                  {wi < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
