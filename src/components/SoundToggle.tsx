"use client";
import { useEffect, useState } from "react";
import { getSoundEnabled, playSound, setSoundEnabled, subscribeSound, unlockAudio } from "@/lib/sound";

export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(getSoundEnabled());
    const unsub = subscribeSound(setOn);
    const unlock = () => {
      if (getSoundEnabled()) void unlockAudio();
    };
    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });
    let last = 0;
    const onOver = (e: Event) => {
      if (!getSoundEnabled()) return;
      const el = (e.target as Element | null)?.closest?.(".paper-card,.liquid-card");
      if (!el) return;
      const related = (e as MouseEvent).relatedTarget as Node | null;
      if (related && el.contains(related)) return;
      const now = performance.now();
      if (now - last < 140) return;
      last = now;
      playSound("paper");
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      unsub();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={on ? "Mute sounds" : "Turn sounds on"}
      aria-pressed={on}
      title={on ? "Sounds on" : "Sounds off"}
      onClick={() => {
        const next = !on;
        setSoundEnabled(next);
        if (next) playSound("chime");
      }}
      className="fixed bottom-5 left-5 z-[79] grid size-11 place-items-center rounded-full border-2 border-fg/40 bg-surface/90 text-fg shadow-paper backdrop-blur transition-transform hover:-translate-y-0.5 active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z" fill={on ? "rgb(var(--accent2) / .35)" : "none"} />
        {on ? (
          <>
            <path d="M15 9a4 4 0 0 1 0 6" />
            <path d="M17.6 6.4a7.6 7.6 0 0 1 0 11.2" />
          </>
        ) : (
          <>
            <path d="m15.5 9.5 4 5" />
            <path d="m19.5 9.5-4 5" />
          </>
        )}
      </svg>
    </button>
  );
}
