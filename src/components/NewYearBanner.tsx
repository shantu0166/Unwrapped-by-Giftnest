"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NEW_YEAR_2027 } from "@/lib/time";

const STORAGE_KEY = "giftnest:nye-banner-dismissed";

export default function NewYearBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (Date.now() >= NEW_YEAR_2027.getTime()) {
      setVisible(false);
      return;
    }
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) setVisible(false);
    } catch {
      // ignore storage access errors
    }
  }, []);

  if (!visible) return null;

  return (
    <aside aria-label="New Year's Eve announcement" className="relative z-10 border-b border-fg/15 bg-accent2 text-[#1B1A17]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
        <p className="text-xs font-semibold leading-snug sm:text-sm">
          <span className="font-display text-base font-semibold sm:text-lg">New Year&apos;s Eve is almost here.</span>{" "}
          Wrap a gift before the clock strikes twelve.
        </p>
        <div className="flex items-center gap-2">
          <Link
            href="/occasions/newyear"
            className="inline-flex min-h-11 items-center justify-center rounded-[0.7rem] border-2 border-fg bg-surface px-4 text-xs font-bold uppercase tracking-[0.12em] text-fg shadow-[2px_3px_0_rgb(27_26_23_/_0.85)] transition-transform hover:-translate-y-0.5"
          >
            Make a gift
          </Link>
          <button
            type="button"
            aria-label="Dismiss announcement"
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
