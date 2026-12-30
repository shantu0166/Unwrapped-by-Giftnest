"use client";
import Link from "next/link";
import type { ComponentProps, PointerEvent as ReactPointerEvent } from "react";

const styles = {
  solid:
    "btn-liquid bg-accent text-onaccent shadow-stamp [--liquid:rgb(var(--accent2))] [--ripple:255_255_255] hover:text-[#1B1A17]",
  gold: "btn-liquid bg-accent2 text-[#1B1A17] shadow-stamp [--liquid:rgb(var(--accent))] [--ripple:255_255_255] hover:text-onaccent",
  outline:
    "btn-liquid border-2 border-fg/75 bg-surface/80 text-fg shadow-[3px_4px_0_rgb(27_26_23_/_0.12)] [--liquid:rgb(var(--accent))] [--ripple:255_75_62] hover:border-accent hover:text-onaccent",
};
const base =
  "group/btn relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-[0.9rem] px-7 text-sm font-semibold tracking-tight transition-[transform,color,filter,background-color,border-color] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] will-change-transform disabled:cursor-not-allowed disabled:opacity-50";
type Variant = { variant?: keyof typeof styles };

const offsets = new WeakMap<HTMLElement, { x: number; y: number; down: boolean }>();

function prefersReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function render(el: HTMLElement) {
  const o = offsets.get(el) ?? { x: 0, y: 0, down: false };
  el.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) scale(${o.down ? 0.93 : 1})`;
}

function magnetic(): {
  onPointerMove: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerLeave: (e: ReactPointerEvent<HTMLElement>) => void;
} {
  return {
    onPointerMove: (e) => {
      if (e.pointerType !== "mouse" || prefersReduced()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.24));
      const dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.34));
      offsets.set(el, { x: dx, y: dy, down: offsets.get(el)?.down ?? false });
      render(el);
    },
    onPointerDown: (e) => {
      if (prefersReduced()) return;
      const el = e.currentTarget;
      const o = offsets.get(el) ?? { x: 0, y: 0, down: false };
      offsets.set(el, { ...o, down: true });
      render(el);
    },
    onPointerUp: (e) => {
      const el = e.currentTarget;
      const o = offsets.get(el) ?? { x: 0, y: 0, down: false };
      offsets.set(el, { ...o, down: false });
      render(el);
    },
    onPointerCancel: (e) => {
      offsets.set(e.currentTarget, { x: 0, y: 0, down: false });
      render(e.currentTarget);
    },
    onPointerLeave: (e) => {
      offsets.set(e.currentTarget, { x: 0, y: 0, down: false });
      render(e.currentTarget);
    },
  };
}

function spawnRipple(e: ReactPointerEvent<HTMLElement>) {
  if (prefersReduced()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2;
  const span = document.createElement("span");
  span.className = "btn-ripple";
  span.style.width = `${size}px`;
  span.style.height = `${size}px`;
  span.style.left = `${e.clientX - r.left}px`;
  span.style.top = `${e.clientY - r.top}px`;
  el.appendChild(span);
  span.addEventListener("animationend", () => span.remove(), { once: true });
  window.setTimeout(() => span.remove(), 900);
}

function popConfetti(el: HTMLElement) {
  if (prefersReduced()) return;
  const r = el.getBoundingClientRect();
  const x = (r.left + r.width / 2) / Math.max(1, window.innerWidth);
  const y = (r.top + r.height / 2) / Math.max(1, window.innerHeight);
  void import("canvas-confetti").then(({ default: confetti }) => {
    confetti({
      particleCount: 26,
      spread: 66,
      startVelocity: 26,
      gravity: 1.1,
      ticks: 150,
      scalar: 0.72,
      disableForReducedMotion: true,
      origin: { x, y },
      colors: ["#FF4B3E", "#FFB627", "#BFD8B8", "#FFF3E0"],
    });
  });
}

export function Button({
  variant = "solid",
  className = "",
  children,
  onClick,
  ...p
}: ComponentProps<"button"> & Variant) {
  const m = magnetic();
  return (
    <button
      {...p}
      data-magnetic
      className={`${base} ${styles[variant]} ${className}`}
      onPointerMove={m.onPointerMove}
      onPointerDown={(e) => {
        m.onPointerDown(e);
        spawnRipple(e);
      }}
      onPointerUp={m.onPointerUp}
      onPointerCancel={m.onPointerCancel}
      onPointerLeave={m.onPointerLeave}
      onClick={(e) => {
        if (variant !== "outline") popConfetti(e.currentTarget);
        onClick?.(e);
      }}
    >
      <span aria-hidden className="liquid-fill" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

export function ButtonLink({
  variant = "solid",
  className = "",
  children,
  onClick,
  ...p
}: ComponentProps<typeof Link> & Variant) {
  const m = magnetic();
  return (
    <Link
      {...p}
      data-magnetic
      className={`${base} ${styles[variant]} ${className}`}
      onPointerMove={m.onPointerMove}
      onPointerDown={(e) => {
        m.onPointerDown(e);
        spawnRipple(e);
      }}
      onPointerUp={m.onPointerUp}
      onPointerCancel={m.onPointerCancel}
      onPointerLeave={m.onPointerLeave}
      onClick={(e) => {
        if (variant !== "outline") popConfetti(e.currentTarget);
        onClick?.(e);
      }}
    >
      <span aria-hidden className="liquid-fill" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </Link>
  );
}
