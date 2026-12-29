"use client";
import Link from "next/link";
import type { ComponentProps, PointerEvent as ReactPointerEvent } from "react";

const styles = {
  solid: "btn-liquid bg-accent text-onaccent shadow-stamp [--liquid:rgb(var(--accent2))] hover:text-[#1B1A17]",
  gold: "btn-liquid bg-accent2 text-[#1B1A17] shadow-stamp [--liquid:rgb(var(--accent))] hover:text-onaccent",
  outline: "btn-liquid border-2 border-fg/75 bg-surface/80 text-fg shadow-[3px_4px_0_rgb(27_26_23_/_0.12)] [--liquid:rgb(var(--accent))] hover:border-accent hover:text-onaccent",
};
const base =
  "group/btn relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-[0.9rem] px-7 text-sm font-semibold tracking-tight transition-[transform,color,filter,background-color,border-color] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] will-change-transform disabled:cursor-not-allowed disabled:opacity-50";
type Variant = { variant?: keyof typeof styles };

const offsets = new WeakMap<HTMLElement, { x: number; y: number; down: boolean }>();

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
  const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return {
    onPointerMove: (e) => {
      if (e.pointerType !== "mouse" || reduce()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.24));
      const dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.34));
      offsets.set(el, { x: dx, y: dy, down: offsets.get(el)?.down ?? false });
      render(el);
    },
    onPointerDown: (e) => {
      if (reduce()) return;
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
      const el = e.currentTarget;
      offsets.set(el, { x: 0, y: 0, down: false });
      render(el);
    },
    onPointerLeave: (e) => {
      const el = e.currentTarget;
      offsets.set(el, { x: 0, y: 0, down: false });
      render(el);
    },
  };
}

export function Button({ variant = "solid", className = "", children, ...p }: ComponentProps<"button"> & Variant) {
  return (
    <button data-magnetic className={`${base} ${styles[variant]} ${className}`} {...magnetic()} {...p}>
      <span aria-hidden className="liquid-fill" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

export function ButtonLink({ variant = "solid", className = "", children, ...p }: ComponentProps<typeof Link> & Variant) {
  return (
    <Link data-magnetic className={`${base} ${styles[variant]} ${className}`} {...magnetic()} {...p}>
      <span aria-hidden className="liquid-fill" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </Link>
  );
}
