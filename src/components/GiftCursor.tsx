"use client";
import { useEffect, useRef, useState } from "react";

export default function GiftCursor({ paused = false }: { paused?: boolean }) {
  const [active, setActive] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active || paused) return;
    const host = hostRef.current;
    if (!host) return;
    document.documentElement.classList.add("has-gift-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { x: pos.x, y: pos.y };
    let raf = 0;
    let last = performance.now();
    let started = false;
    let hover = false;
    let down = false;

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(2.2, Math.max(0.5, (now - last) / 16.67));
      last = now;
      cur.x += (pos.x - cur.x) * Math.min(1, 0.28 * dt);
      cur.y += (pos.y - cur.y) * Math.min(1, 0.28 * dt);
      const dx = pos.x - cur.x;
      const tilt = Math.max(-14, Math.min(14, dx * 0.35));
      host.style.transform = `translate3d(${(cur.x - 16).toFixed(2)}px, ${(cur.y - 16).toFixed(2)}px, 0) rotate(${(tilt + (hover ? 10 : 0)).toFixed(1)}deg) scale(${down ? 0.82 : hover ? 1.22 : 1})`;
      if (Math.abs(pos.x - cur.x) > 0.2 || Math.abs(pos.y - cur.y) > 0.2) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!started) {
        started = true;
        cur.x = pos.x;
        cur.y = pos.y;
        host.style.opacity = "1";
      }
      const target = e.target as Element | null;
      hover = !!target?.closest("a,button,summary,input,textarea,select,label,[data-magnetic],.paper-card,.liquid-card");
      kick();
    };
    const onDown = () => {
      down = true;
      kick();
    };
    const onUp = () => {
      down = false;
      kick();
    };
    const onLeave = () => {
      host.style.opacity = "0";
      started = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.documentElement.classList.remove("has-gift-cursor");
      host.style.opacity = "0";
    };
  }, [active, paused]);

  if (!active) return null;
  return (
    <div ref={hostRef} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[93] h-8 w-8 opacity-0 transition-opacity duration-200 will-change-transform">
      <svg viewBox="0 0 32 32" className="h-full w-full drop-shadow-[0_3px_4px_rgb(27_26_23_/_0.28)]">
        <rect x="5" y="13" width="22" height="15" rx="3" fill="rgb(var(--surface))" stroke="rgb(var(--fg))" strokeOpacity=".75" strokeWidth="1.6" />
        <rect x="3.5" y="10" width="25" height="6" rx="2" fill="rgb(var(--bg))" stroke="rgb(var(--fg))" strokeOpacity=".75" strokeWidth="1.6" />
        <rect x="13.5" y="10" width="5" height="18" fill="rgb(var(--accent))" />
        <rect x="3.5" y="12" width="25" height="2.5" fill="rgb(var(--accent) / .85)" />
        <path d="M16 10c-2-5-7-5-6-1.5.6 1.9 4.3 2.2 6 1.5Zm0 0c2-5 7-5 6-1.5-.6 1.9-4.3 2.2-6 1.5Z" fill="rgb(var(--accent2))" stroke="rgb(var(--fg))" strokeOpacity=".55" strokeWidth="1" />
      </svg>
    </div>
  );
}
