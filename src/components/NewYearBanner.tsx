"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { newYearBannerActive } from "@/lib/time";

const STORAGE_KEY = "giftnest:new-year-banner-dismissed";

export default function NewYearBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!newYearBannerActive()) return;
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // ignore storage access errors
    }
    setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <aside aria-label="New Year greeting" className="relative z-10 border-b border-fg/15 bg-accent2 text-[#1B1A17]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6">
        <p className="text-xs font-semibold leading-snug sm:text-sm">
          <span className="font-display text-sm font-semibold sm:text-base">Happy New Year 2027</span>{" "}
          <span className="hidden sm:inline">— a little paper joy for the year ahead.</span>
        </p>
        <div className="flex items-center gap-1.5">
          <Link
            href="/occasions/newyear"
            className="inline-flex min-h-11 items-center justify-center rounded-[0.7rem] border-2 border-fg bg-surface px-3.5 text-xs font-bold uppercase tracking-[0.12em] text-fg shadow-[2px_3px_0_rgb(27_26_23_/_0.85)] transition-transform hover:-translate-y-0.5"
          >
            New Year cards
          </Link>
          <button
            type="button"
            aria-label="Dismiss New Year greeting"
            onClick={() => {
              setVisible(false);
              try {
                window.localStorage.setItem(STORAGE_KEY, "1");
              } catch {
                // ignore storage access errors
              }
            }}
            className="grid size-11 place-items-center rounded-full border-2 border-fg/25 bg-surface/70 text-lg font-bold leading-none text-fg transition-colors hover:border-fg hover:bg-surface"
          >
            ×
          </button>
        </div>
      </div>
    </aside>
  );
}
