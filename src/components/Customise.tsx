"use client";
import { m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { expiryLabel, featureAllowed, formatPrice, getPlan, planAllowsTheme, planFeatures, planForTheme, plans, type PlanId } from "@/lib/plans";
import type { TimelineItem } from "@/lib/extras-types";
import { trackClient } from "@/lib/visitor";
import { DEFAULT_OCCASION, LOOKING_FORWARD_PROMPTS, OCCASION_IDS, OCCASION_LABELS, type Occasion } from "@/config/occasions";
import { defaultTemplateFor, templates, type Template } from "@/config/templates";
import TemplateArt from "./TemplateArt";
import { Button } from "./ui/Button";

type RazorpayCtor = new (o: object) => { open(): void };

const loadRazorpay = () =>
  new Promise<RazorpayCtor>((ok, no) => {
    const w = window as unknown as { Razorpay?: RazorpayCtor };
    if (w.Razorpay) return ok(w.Razorpay);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => ok(w.Razorpay!);
    s.onerror = () => { s.remove(); no(new Error("Couldn't load payment. Check your internet.")); };
    document.body.append(s);
  });

async function post(path: string, body: object) {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

const input = "w-full rounded-[0.9rem] border-2 border-fg/15 bg-surface px-4 py-3 font-sans text-base font-normal tracking-normal shadow-[inset_0_1px_0_rgb(255_255_255_/_0.8)] transition-colors placeholder:text-muted/50 focus:border-accent focus:outline-none";
const label = "grid gap-1.5 text-sm font-semibold tracking-tight";

function LockIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export default function Customise({ t, initialPlan }: { t: Template; initialPlan?: string }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [f, setF] = useState<{ to: string; from: string; message: string; plan: PlanId }>(() => {
    const requested = getPlan(initialPlan);
    return {
      to: "",
      from: "",
      message: t.message as string,
      plan: requested && !requested.comingSoon ? requested.id : "free",
    };
  });
  const [lookingForward, setLookingForward] = useState("");
  const [templateId, setTemplateId] = useState(t.id);
  const [occasion, setOccasion] = useState<Occasion>(t.occasion ?? DEFAULT_OCCASION);
  const [unlockAt, setUnlockAt] = useState("");
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const active = templates.find((x) => x.id === templateId) ?? t;
  const bind = (k: "to" | "from" | "message") => ({ value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  function chooseOccasion(next: Occasion) {
    setOccasion(next);
    const nextTemplate = defaultTemplateFor(next);
    setTemplateId(nextTemplate.id);
    setF((prev) => ({ ...prev, message: nextTemplate.message }));
  }
  const done = (slug: string) => {
    try {
      const ms = unlockAt ? Date.parse(unlockAt) : Number.NaN;
      const memories = timeline
        .filter((m) => m.date.trim() && m.title.trim())
        .map((m) => ({ date: m.date.trim(), title: m.title.trim(), note: m.note.trim(), photoUrl: m.photoUrl.trim() }));
      window.sessionStorage.setItem(
        `giftnest:extras:${slug}`,
        JSON.stringify({
          unlockAt: Number.isFinite(ms) ? new Date(ms).toISOString() : null,
          mood: occasion,
          timeline: memories,
          lookingForward: lookingForward.trim() || null,
        }),
      );
    } catch {
      /* extras are optional */
    }
    void trackClient("created", { giftId: slug, occasion, meta: { plan: f.plan, template: active.id } });
    if (selectedPlan.price > 0) {
      void trackClient("plan_purchased", { giftId: slug, occasion, meta: { plan: f.plan, amount: selectedPlan.price } });
    }
    router.push(`/success/${slug}`);
  };
  const setMemory = (i: number, key: keyof TimelineItem, value: string) =>
    setTimeline(timeline.map((m, idx) => (idx === i ? { ...m, [key]: value } : m)));
  const stop = (e: unknown) => { setError((e as Error).message); setBusy(false); };

  const selectedPlan = getPlan(f.plan) ?? plans[0];
  const templateAllowed = planAllowsTheme(selectedPlan, active.id);
  const upgradeForTemplate = planForTheme(active.id);
  const steps = ["Design", "Details", "Wrap"] as const;
  const detailsDone = Boolean(f.to.trim() && f.from.trim() && f.message.trim());
  const currentStep = detailsDone ? 2 : 1;
  const progress = (currentStep / (steps.length - 1)) * 100;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!templateAllowed) return;
    setBusy(true);
    setError("");
    try {
      const order = await post("/api/order", { ...f, template: active.id });
      if (order.slug) return done(order.slug);
      // TODO(payments): Connect the payment provider checkout here. The server
      // keeps the gift pending until the provider's payment is verified.
      const Razorpay = await loadRazorpay();
      new Razorpay({
        key: order.keyId, order_id: order.orderId, amount: order.amount, currency: "INR", name: "GiftNest",
        handler: (r: object) => post("/api/verify", r).then((d) => done(d.slug)).catch(stop),
        modal: { ondismiss: () => setBusy(false) },
      }).open();
    } catch (err) {
      stop(err);
    }
  }

  const shown = { ...active, greeting: f.to ? `Dear ${f.to},` : active.greeting, message: `${f.message}${f.from ? ` From ${f.from}` : ""}` };

  return (
    <div className="grid items-start gap-10 md:grid-cols-[1.02fr_.98fr] md:gap-12">
      <div className="relative mx-auto w-full max-w-sm md:sticky md:top-24">
        <span aria-hidden className="tape -top-3 left-6 -rotate-6" />
        <span aria-hidden className="tape tape-soft -top-3 right-6 rotate-6" />
        <m.div
          key={f.plan}
          initial={reduce ? false : { scale: 0.965, rotate: -1.6, opacity: 0.72 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 16, mass: 0.7 }}
          className="tilt-l relative will-change-transform"
        >
          <TemplateArt t={shown as unknown as Template} />
        </m.div>
        <p className="mt-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">live preview</p>
      </div>
      <form onSubmit={submit} className="grid content-start gap-5 rounded-paper border border-fg/10 bg-surface/70 p-6 shadow-paper sm:p-8">
        <div>
          <span className="stamp stamp-flat">step two</span>
          <h2 className="mt-4 text-3xl">Add the names</h2>
          <p className="mt-2 text-sm text-muted">The card updates as you type.</p>
        </div>
        <ol aria-label="Progress" className="relative grid grid-cols-3 gap-2">
          <span aria-hidden className="absolute left-[16.66%] right-[16.66%] top-[0.95rem] h-[2px] bg-fg/10" />
          <m.span
            aria-hidden
            className="absolute left-[16.66%] top-[0.95rem] h-[2px] origin-left bg-accent"
            initial={false}
            animate={{ width: `${progress * 0.6666}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
            style={{ maxWidth: "66.68%" }}
          />
          {steps.map((s, i) => {
            const done = i < currentStep;
            const active = i === currentStep;
            return (
              <li key={s} className="relative z-10 flex flex-col items-center gap-1.5 text-center">
                <m.span
                  animate={reduce ? undefined : active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={reduce ? undefined : active ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : { type: "spring", stiffness: 260, damping: 18 }}
                  className={`grid size-[1.9rem] place-items-center rounded-full border-2 text-[11px] font-bold transition-colors duration-300 ${done ? "border-accent bg-accent text-onaccent" : active ? "border-accent bg-surface text-accent" : "border-fg/20 bg-surface text-muted"}`}
                >
                  {done ? <CheckIcon className="size-3.5" /> : i + 1}
                </m.span>
                <span className={`text-[10px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${active ? "text-accent" : "text-muted"}`}>{s}</span>
              </li>
            );
          })}
        </ol>
        <label className={label}>Their name<input required maxLength={40} className={input} {...bind("to")} /></label>
        <label className={label}>Your name<input required maxLength={40} className={input} {...bind("from")} /></label>
        <label className={label}>Message<textarea required maxLength={280} rows={3} className={`${input} resize-y`} {...bind("message")} /></label>
        <label className={label}>
          {LOOKING_FORWARD_PROMPTS[occasion]}
          <span className="text-xs font-normal text-muted">(optional)</span>
          <input
            maxLength={80}
            className={input}
            placeholder="e.g. a trip to Goa, a new home, quieter mornings"
            value={lookingForward}
            onChange={(e) => setLookingForward(e.target.value)}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Occasion
            <select className={input} value={occasion} onChange={(e) => chooseOccasion(e.target.value as Occasion)}>
              {OCCASION_IDS.map((o) => (
                <option key={o} value={o}>{OCCASION_LABELS[o]}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Unlock on (optional)
            <input type="datetime-local" className={input} value={unlockAt} onChange={(e) => setUnlockAt(e.target.value)} />
          </label>
        </div>
        <p className="-mt-2 text-xs leading-relaxed text-muted">
          Your occasion switches to a matching card and changes the gift page colours, floating particles and unwrap sound. Set an unlock time to keep the box sealed until then.
        </p>

        <fieldset className="paper-inner rounded-[1rem] p-4">
          <legend className="px-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Memory timeline (optional)</legend>
          <p className="mt-1 text-xs leading-relaxed text-muted">Add up to 8 moments for the gift page. Photos need a public https image link.</p>
          {timeline.length > 0 && (
            <div className="mt-3 grid gap-3">
              {timeline.map((m, i) => (
                <div key={i} className="grid gap-2 rounded-[0.8rem] border border-fg/10 bg-surface p-3 sm:grid-cols-2">
                  <input aria-label={`Memory ${i + 1} date`} placeholder="Date (e.g. 14 Feb 2025)" maxLength={40} className={input} value={m.date} onChange={(e) => setMemory(i, "date", e.target.value)} />
                  <input aria-label={`Memory ${i + 1} title`} placeholder="Title" maxLength={80} className={input} value={m.title} onChange={(e) => setMemory(i, "title", e.target.value)} />
                  <input aria-label={`Memory ${i + 1} note`} placeholder="A line about it (optional)" maxLength={180} className={`${input} sm:col-span-2`} value={m.note} onChange={(e) => setMemory(i, "note", e.target.value)} />
                  <input aria-label={`Memory ${i + 1} photo link`} placeholder="Photo https link (optional)" maxLength={600} className={`${input} sm:col-span-2`} value={m.photoUrl} onChange={(e) => setMemory(i, "photoUrl", e.target.value)} />
                  <button type="button" onClick={() => setTimeline(timeline.filter((_, idx) => idx !== i))} className="inline-flex min-h-11 items-center justify-self-start text-xs text-muted underline decoration-dashed underline-offset-4 transition-colors hover:text-accent sm:col-span-2">
                    Remove memory
                  </button>
                </div>
              ))}
            </div>
          )}
          <button
            type="button"
            disabled={timeline.length >= 8}
            onClick={() => setTimeline([...timeline, { date: "", title: "", note: "", photoUrl: "" }])}
            className="mt-2 inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.16em] text-accent underline decoration-dashed underline-offset-4 disabled:opacity-40"
          >
            + Add a memory
          </button>
        </fieldset>

        <fieldset>
          <legend className={label}>Plan</legend>
          <div className="mt-1.5 grid gap-2.5 sm:grid-cols-3">
            {plans.map((p) => {
              const active = p.id === f.plan;
              const locked = p.comingSoon;
              return (
                <label
                  key={p.id}
                  aria-disabled={locked || undefined}
                  className={`relative flex flex-col gap-1 rounded-[0.9rem] border-2 px-3 py-2.5 transition-colors ${locked ? "cursor-not-allowed border-dashed border-fg/20 bg-bg/60" : active ? "cursor-pointer border-accent bg-accent/10 focus-within:ring-2 focus-within:ring-accent/50" : "cursor-pointer border-fg/15 bg-surface hover:border-fg/30 focus-within:ring-2 focus-within:ring-accent/50"}`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={p.id}
                    checked={active}
                    disabled={locked}
                    onChange={() => setF({ ...f, plan: p.id })}
                    className="sr-only"
                  />
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-display text-lg font-semibold leading-none">
                      {locked && <LockIcon className="size-3.5 shrink-0 text-muted" />}
                      {p.name}
                    </span>
                    <span className={`font-display text-lg font-semibold leading-none ${locked ? "text-muted" : "text-accent"}`}>{formatPrice(p.price)}</span>
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {locked ? "coming soon · waitlist open" : `${p.price === 0 ? "free" : "per gift"} · ${expiryLabel(p.expiryDays)} link`}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-muted">
            Free works end to end today. Plus and Premium are coming soon —{" "}
            <Link href="/pricing#waitlist" className="font-semibold text-accent underline decoration-dashed underline-offset-4">
              join the waitlist
            </Link>
            .
          </p>
        </fieldset>

        <div className="paper-inner rounded-[1rem] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Included in {selectedPlan.name}</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {planFeatures.map((row) => {
              const allowed = featureAllowed(selectedPlan, row.key);
              const upgrade = getPlan(row.minPlan);
              return (
                <li key={row.key} className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 ${allowed ? "" : "text-muted"}`}>
                  <span className="flex items-center gap-2">
                    {allowed ? <CheckIcon className="size-4 shrink-0 text-accent" /> : <LockIcon className="size-4 shrink-0 text-muted" />}
                    <span className={allowed ? "" : "opacity-70"}>{row.label}</span>
                  </span>
                  {!allowed && upgrade && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                      {upgrade.comingSoon ? `${upgrade.name} · coming soon` : `Upgrade to ${upgrade.name}`}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {!templateAllowed && upgradeForTemplate && (
            <div role="alert" className="mt-3 grid gap-2.5 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2.5 text-xs leading-relaxed text-accent">
              <span className="flex items-start gap-2">
                <LockIcon className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  <strong className="font-semibold">{active.name} is a {upgradeForTemplate.name} design and isn&apos;t included on Free.</strong>{" "}
                  {upgradeForTemplate.comingSoon ? `${upgradeForTemplate.name} is coming soon.` : `Switch to ${upgradeForTemplate.name} below to send it.`} Pick a Free design, or join the waitlist.
                </span>
              </span>
              <span className="flex flex-wrap gap-2">
                <Link
                  href="/pricing#waitlist"
                  className="inline-flex min-h-11 items-center rounded-[0.7rem] border-2 border-accent bg-accent px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-onaccent transition-transform hover:-translate-y-0.5"
                >
                  Join {upgradeForTemplate.name} waitlist
                </Link>
                <Link
                  href={`/occasions/${active.occasion}`}
                  className="inline-flex min-h-11 items-center rounded-[0.7rem] border-2 border-accent/40 bg-surface px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-accent transition-colors hover:border-accent"
                >
                  Pick a Free design
                </Link>
              </span>
            </div>
          )}
        </div>

        {error && <p role="alert" className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent">{error}</p>}
        <Button disabled={busy || !templateAllowed} className="mt-1 w-full sm:w-auto sm:justify-self-start">
          {busy ? "Please wait" : !templateAllowed && upgradeForTemplate ? `${upgradeForTemplate.name} is coming soon` : selectedPlan.price === 0 ? "Wrap my gift" : "Continue to payment"}
        </Button>
      </form>
    </div>
  );
}
