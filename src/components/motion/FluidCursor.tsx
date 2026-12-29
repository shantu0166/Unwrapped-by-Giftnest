"use client";
import { useEffect, useRef, useState } from "react";

const SIZE = 240;
const C = SIZE / 2;
type Dot = { x: number; y: number };

export default function FluidCursor() {
  const [active, setActive] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const glossRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<SVGEllipseElement>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const host = hostRef.current;
    const gloss = glossRef.current;
    const main = mainRef.current;
    const dots = dotsRef.current.filter(Boolean) as SVGCircleElement[];
    if (!host || !gloss || !main) return;

    document.documentElement.classList.add("has-fluid-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const head = { x: pos.x, y: pos.y };
    const trail: Dot[] = [
      { x: pos.x, y: pos.y },
      { x: pos.x, y: pos.y },
      { x: pos.x, y: pos.y },
    ];
    let started = false;
    let hover = false;
    let angle = 0;
    let raf = 0;
    let last = performance.now();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!started) {
        started = true;
        head.x = trail[0].x = trail[1].x = trail[2].x = pos.x;
        head.y = trail[0].y = trail[1].y = trail[2].y = pos.y;
      }
      const target = e.target as Element | null;
      const hot = !!target?.closest("a,button,summary,input,textarea,select,label,[data-magnetic],.paper-card,.tilt-l,.tilt-r,.liquid-card");
      if (hot !== hover) {
        hover = hot;
        host.dataset.hover = hot ? "1" : "0";
        gloss.dataset.hover = hot ? "1" : "0";
      }
    };
    const onLeave = () => {
      started = false;
    };

    const tick = (now: number) => {
      raf = 0;
      const k = Math.min(2, Math.max(0.4, (now - last) / 16.67));
      last = now;
      head.x += (pos.x - head.x) * Math.min(1, 0.3 * k);
      head.y += (pos.y - head.y) * Math.min(1, 0.3 * k);

      let px = head.x;
      let py = head.y;
      for (let i = 0; i < trail.length; i++) {
        const ease = Math.max(0.06, 0.2 - i * 0.045);
        trail[i].x += (px - trail[i].x) * Math.min(1, ease * k);
        trail[i].y += (py - trail[i].y) * Math.min(1, ease * k);
        dots[i]?.setAttribute("cx", (C + trail[i].x - head.x).toFixed(1));
        dots[i]?.setAttribute("cy", (C + trail[i].y - head.y).toFixed(1));
        px = trail[i].x;
        py = trail[i].y;
      }

      const vx = pos.x - head.x;
      const vy = pos.y - head.y;
      const speed = Math.hypot(vx, vy);
      if (speed > 0.4) {
        const next = (Math.atan2(vy, vx) * 180) / Math.PI;
        const diff = ((next - angle + 540) % 360) - 180;
        angle += diff * 0.22;
      }
      const stretch = Math.min(22, speed * 0.65);
      const base = hover ? 27 : 21;
      main.setAttribute("rx", (base + stretch).toFixed(1));
      main.setAttribute("ry", Math.max(11, base - stretch * 0.38).toFixed(1));
      main.setAttribute("transform", `rotate(${angle.toFixed(1)} ${C} ${C})`);

      host.style.transform = `translate3d(${(head.x - C).toFixed(2)}px, ${(head.y - C).toFixed(2)}px, 0)`;
      gloss.style.transform = `translate3d(${head.x.toFixed(2)}px, ${head.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${hover ? 1.45 : 1})`;

      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.classList.remove("has-fluid-cursor");
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div
        ref={glossRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[89] h-20 w-20 rounded-full will-change-transform"
        style={{
          background: "radial-gradient(circle, rgb(255 75 62 / .16), transparent 68%)",
          backdropFilter: "blur(2px) saturate(1.35) brightness(1.05)",
          WebkitBackdropFilter: "blur(2px) saturate(1.35) brightness(1.05)",
        }}
      />
      <div
        ref={hostRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] h-[240px] w-[240px] will-change-transform"
        style={{ mixBlendMode: "multiply" }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
          <defs>
            <filter id="fluid-goo" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
            </filter>
          </defs>
          <g filter="url(#fluid-goo)" fill="#FF4B3E" opacity="0.8">
            <ellipse ref={mainRef} cx="120" cy="120" rx="21" ry="21" />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                ref={(el) => {
                  dotsRef.current[i] = el;
                }}
                cx="120"
                cy="120"
                r={i === 0 ? 16 : i === 1 ? 11 : 7}
              />
            ))}
          </g>
        </svg>
      </div>
    </>
  );
}
