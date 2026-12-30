"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";

export default function Tilt({
  children,
  className = "",
  max = 10,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const glareRef = useRef<HTMLSpanElement>(null);

  const set = (el: HTMLElement, x: number, y: number, active: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.willChange = active ? "transform" : "";
    el.style.transform = active
      ? `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`
      : "perspective(900px) rotateY(0deg) rotateX(0deg)";
    if (glareRef.current) {
      glareRef.current.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
      glareRef.current.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      glareRef.current.style.opacity = active ? "1" : "0";
    }
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    set(e.currentTarget, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5, true);
  };

  return (
    <div
      onPointerMove={move}
      onPointerLeave={(e) => set(e.currentTarget, 0, 0, false)}
      className={`relative transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:!transform-none ${className}`}
    >
      {children}
      {glare && (
        <span
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 rounded-[1.5rem] opacity-0 mix-blend-soft-light transition-opacity duration-300"
          style={{ background: "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / .85), transparent 62%)" }}
        />
      )}
    </div>
  );
}
