"use client";
import { useEffect, useState } from "react";

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const run = () => setLeft(Math.max(0, new Date(2027, 0, 1).getTime() - Date.now()));
    run();
    const id = setInterval(run, 1000);
    return () => clearInterval(id);
  }, []);
  if (left === null) return <div className="h-24" />;
  if (!left) return <p className="font-display text-4xl font-semibold text-accent">2027 is here!</p>;
  const s = Math.floor(left / 1000);
  const parts = [["days", Math.floor(s / 86400)], ["hours", Math.floor(s / 3600) % 24], ["minutes", Math.floor(s / 60) % 60], ["seconds", s % 60]] as const;
  return (
    <div aria-label="Time left until 2027" className="flex flex-wrap gap-2.5 sm:gap-3">
      {parts.map(([label, v], i) => (
        <div
          key={label}
          className={`paper-inner min-w-[4.2rem] rounded-[0.85rem] px-3 py-3 text-center ${i % 2 ? "tilt-r" : "tilt-l"}`}
        >
          <div className="font-display text-3xl font-semibold leading-none tabular-nums text-accent">{String(v).padStart(2, "0")}</div>
          <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}
