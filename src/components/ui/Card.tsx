import type { ComponentProps } from "react";

export function Card({ glass, className = "", children, ...p }: ComponentProps<"div"> & { glass?: boolean }) {
  return (
    <div className={`liquid-card relative rounded-paper border border-fg/10 p-6 shadow-paper ${glass ? "bg-surface/85" : "bg-surface"} ${className}`} {...p}>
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
