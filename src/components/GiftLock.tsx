"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import Countdown from "./Countdown";

export default function GiftLock({ unlockAt, toName, children }: { unlockAt?: string | null; toName: string; children: ReactNode }) {
  const target = unlockAt ? Date.parse(unlockAt) : Number.NaN;
  const valid = Number.isFinite(target);
  const [unlocked, setUnlocked] = useState(() => !valid || target <= Date.now());
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!valid || unlocked) return;
    let id = 0;
    const schedule = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        setUnlocked(true);
        return;
      }
      id = window.setTimeout(schedule, Math.min(remaining, 60_000));
    };
    schedule();
    return () => window.clearTimeout(id);
  }, [valid, target, unlocked]);

  if (!valid || unlocked) return <>{children}</>;

  const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(target);

  return (
    <div className="mx-auto max-w-lg">
      <span className="stamp">sealed for now</span>
      <h1 className="mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">{toName}, a parcel is waiting</h1>
      <p className="mx-auto mt-4 max-w-sm leading-relaxed text-muted">
        This gift unlocks on {when} IST. Leave the page open and the ribbon will be ready the moment the countdown ends.
      </p>
      <div className="mt-8">
        <Countdown target={target} title="Unlocks in" doneTitle="The wait is over" doneSubtitle="Opening your gift…" celebrate={false} tickSound />
      </div>
      {!reduce && <p className="mt-4 text-xs text-muted">Sealed with a little patience.</p>}
      <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
        no peeking
      </motion.p>
    </div>
  );
}
