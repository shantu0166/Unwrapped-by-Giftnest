"use client";
import Image from "next/image";
import type { TimelineItem } from "@/lib/extras-types";
import Parallax from "./motion/Parallax";

export default function Timeline({ items }: { items: TimelineItem[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-8 text-left">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-muted">a few moments</p>
      <ol className="relative mt-4 grid gap-5 border-l-2 border-dashed border-accent/40 pl-5">
        {items.map((m, i) => (
          <li key={`${m.date}-${m.title}-${i}`} className="relative">
            <span aria-hidden className="absolute -left-[1.66rem] top-1.5 size-3 rounded-full border-2 border-accent bg-surface" />
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{m.date}</p>
            <h3 className="mt-1 font-display text-xl leading-tight">{m.title}</h3>
            {m.note && <p className="mt-1 text-sm leading-relaxed text-muted">{m.note}</p>}
            {m.photoUrl && (
              <div className="relative mt-3 h-48 overflow-hidden rounded-[1rem] border border-fg/10 bg-surface">
                <Parallax speed={0.07} className="relative h-full overflow-hidden">
                  <Image
                    src={m.photoUrl}
                    alt={m.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 90vw, 360px"
                    referrerPolicy="no-referrer"
                    className="scale-110 object-cover"
                  />
                </Parallax>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
