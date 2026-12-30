"use client";
import { useState } from "react";

export default function Waitlist({ plan }: { plan: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "busy") return;
    setState("busy");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't join the waitlist. Try again.");
      setState("done");
      setMessage("You're on the list. We'll email you when it's ready.");
    } catch (err) {
      setState("error");
      setMessage((err as Error).message);
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-[0.8rem] border border-accent/35 bg-accent/10 px-3 py-2 font-sans text-xs font-normal leading-relaxed tracking-normal text-fg">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-2">
      <label className="sr-only" htmlFor={`waitlist-${plan.toLowerCase()}`}>
        Email for the {plan} waitlist
      </label>
      <input
        id={`waitlist-${plan.toLowerCase()}`}
        type="email"
        required
        autoComplete="email"
        maxLength={254}
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-h-11 w-full min-w-0 rounded-[0.8rem] border-2 border-fg/15 bg-surface px-3 py-2 font-sans text-base font-normal tracking-normal text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none sm:text-sm"
      />
      <button
        type="submit"
        disabled={state === "busy"}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-[0.8rem] border-2 border-fg bg-accent px-4 text-xs font-bold uppercase tracking-[0.12em] text-onaccent transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {state === "busy" ? "Joining…" : `Join ${plan} waitlist`}
      </button>
      {state === "error" && (
        <p role="alert" className="font-sans text-xs font-normal tracking-normal text-accent">
          {message}
        </p>
      )}
    </form>
  );
}
