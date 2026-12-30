"use client";
import { useState } from "react";
import { REACTIONS, type Reaction } from "@/lib/extras-types";
import { getVisitorId } from "@/lib/visitor";

const LABELS: Record<Reaction, string> = { heart: "Love", clap: "Clap", laugh: "Laugh" };

function Icon({ kind }: { kind: Reaction }) {
  if (kind === "heart")
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8.4a3.8 3.8 0 0 1 7 2.4C19 15.6 12 20 12 20Z" />
      </svg>
    );
  if (kind === "clap")
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 3v4M5.5 6.5l2.6 2.6M18.5 6.5l-2.6 2.6M9 13l3-3 6 6-3 3a2.5 2.5 0 0 1-3.5 0L9 16.5a2.5 2.5 0 0 1 0-3.5Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
    </svg>
  );
}

export default function GiftReactions({ slug }: { slug: string }) {
  const [sent, setSent] = useState<Reaction | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(reaction: Reaction) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, reaction, userId: getVisitorId() }),
      });
      if (!res.ok) throw new Error("failed");
      setSent(reaction);
    } catch {
      setError("Couldn't send that just now. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">send a little something back</p>
      <div className="mt-2.5 flex flex-wrap justify-center gap-2">
        {REACTIONS.map((r) => (
          <button
            key={r}
            type="button"
            disabled={busy}
            aria-pressed={sent === r}
            onClick={() => send(r)}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-4 text-xs font-bold transition-colors disabled:opacity-60 ${
              sent === r ? "border-accent bg-accent text-onaccent" : "border-fg/15 bg-surface text-fg hover:border-accent hover:text-accent"
            }`}
          >
            <Icon kind={r} />
            {LABELS[r]}
          </button>
        ))}
      </div>
      {sent && <p className="mt-2 text-xs text-muted">Sent with love. The sender will see it.</p>}
      {error && <p role="alert" className="mt-2 text-xs text-accent">{error}</p>}
    </div>
  );
}
