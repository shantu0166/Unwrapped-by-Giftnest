"use client";
import { useRef, type ComponentProps, type PointerEvent } from "react";

export function Card({
  glass,
  className = "",
  children,
  onPointerMove,
  ...p
}: ComponentProps<"div"> & { glass?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const track = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={track}
      className={`card-glow card-shine float-soft liquid-card relative rounded-paper border border-fg/10 p-6 shadow-paper ${glass ? "bg-surface/85" : "bg-surface"} ${className}`}
      {...p}
    >
      <span aria-hidden className="liquid-fill-card">
        <span className="liquid-fill-blob" />
      </span>
      {children}
    </div>
  );
}

export function Section({ className = "", ...p }: ComponentProps<"section">) {
  return <section className={`mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 md:py-28 ${className}`} {...p} />;
}
