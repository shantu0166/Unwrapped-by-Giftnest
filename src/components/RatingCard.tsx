"use client";
import { useEffect, useState, type FormEvent } from "react";

const KEY = "giftnest:rating";

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8L12 3.6Z" />
    </svg>
  );
}

export default function RatingCard() {
  const [ready, setReady] = useState(false);
  const [rated, setRated] = useState(false);
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { stars?: unknown };
        if (typeof saved?.stars === "number" && saved.stars >= 1 && saved.stars <= 5) setRated(true);
      }
    } catch {
      /* localStorage unavailable: still allow rating this session */
    }
    setReady(true);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || rated || stars < 1) return;
    setBusy(true);
    const clean = feedback.replace(/\s+/g, " ").trim().slice(0, 200);
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ stars, feedback: clean, createdAt: new Date().toISOString() }));
    } catch {
      /* storage blocked: keep going */
    }
    setRated(true);
    void fetch("/api/ratings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stars, feedback: clean }),
    }).catch(() => {});
  }

  if (!ready) return null;

  return (
    <div className="mx-auto mt-6 w-full max-w-sm min-w-0 break-words rounded-2xl border border-fg/15 bg-surface/95 p-4 text-center shadow-paper sm:p-5">
      {rated ? (
        <p className="font-display text-lg font-semibold">Thanks!</p>
      ) : (
        <form onSubmit={submit} className="min-w-0">
          <p className="font-display text-lg font-semibold leading-tight">Loved this? Rate GiftNest</p>
          <div role="radiogroup" aria-label="Rate GiftNest out of 5 stars" className="mt-3 flex justify-center gap-0.5">
            {[1, 2, 3, 4, 5].map((n) => {
              const active = n <= (hover || stars);
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={stars === n}
                  aria-label={`${n} star${n === 1 ? "" : "s"}`}
                  onClick={() => setStars(n)}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  className={`grid size-11 place-items-center rounded-full transition-colors ${active ? "text-accent2" : "text-fg/30 hover:text-accent2"}`}
                >
                  <Star filled={active} />
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex min-w-0 items-stretch gap-2">
            <input
              type="text"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value.slice(0, 200))}
              maxLength={200}
              placeholder="Optional one-line feedback"
              aria-label="Optional feedback"
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-fg/20 bg-bg/70 px-3 text-sm text-fg placeholder:text-muted/80 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={stars < 1 || busy}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border-2 border-fg bg-accent px-4 text-xs font-bold uppercase tracking-[0.12em] text-onaccent transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
