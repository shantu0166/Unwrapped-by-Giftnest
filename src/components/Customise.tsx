"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { paymentsOn, plans } from "@/config/site";
import type { Template } from "@/config/templates";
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
  if (!res.ok) throw new Error(data.error);
  return data;
}

const input = "w-full rounded-[0.9rem] border-2 border-fg/15 bg-surface px-4 py-3 font-sans text-base font-normal tracking-normal shadow-[inset_0_1px_0_rgb(255_255_255_/_0.8)] transition-colors placeholder:text-muted/50 focus:border-accent focus:outline-none";
const label = "grid gap-1.5 text-sm font-semibold tracking-tight";

export default function Customise({ t }: { t: Template }) {
  const router = useRouter();
  const [f, setF] = useState({ to: "", from: "", message: t.message as string, plan: "free" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bind = (k: keyof typeof f) => ({ value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  const done = (slug: string) => router.push(`/success/${slug}`);
  const stop = (e: unknown) => { setError((e as Error).message); setBusy(false); };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const order = await post("/api/order", { ...f, template: t.id });
      if (order.slug) return done(order.slug);
      const Razorpay = await loadRazorpay();
      new Razorpay({
        key: order.keyId, order_id: order.orderId, amount: order.amount, currency: "INR", name: "Unwrap",
        handler: (r: object) => post("/api/verify", r).then((d) => done(d.slug)).catch(stop),
        modal: { ondismiss: () => setBusy(false) },
      }).open();
    } catch (err) {
      stop(err);
    }
  }

  const shown = { ...t, greeting: f.to ? `Dear ${f.to},` : t.greeting, message: `${f.message}${f.from ? ` From ${f.from}` : ""}` };

  return (
    <div className="grid items-start gap-10 md:grid-cols-[1.02fr_.98fr] md:gap-12">
      <div className="relative mx-auto w-full max-w-sm md:sticky md:top-24">
        <span aria-hidden className="tape -top-3 left-6 -rotate-6" />
        <span aria-hidden className="tape tape-soft -top-3 right-6 rotate-6" />
        <div className="tilt-l relative">
          <TemplateArt t={shown as unknown as Template} />
        </div>
        <p className="mt-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">live preview</p>
      </div>
      <form onSubmit={submit} className="grid content-start gap-5 rounded-paper border border-fg/10 bg-surface/70 p-6 shadow-paper sm:p-8">
        <div>
          <span className="stamp stamp-flat">step two</span>
          <h2 className="mt-4 text-3xl">Add the names</h2>
          <p className="mt-2 text-sm text-muted">The card updates as you type.</p>
        </div>
        <label className={label}>Their name<input required maxLength={40} className={input} {...bind("to")} /></label>
        <label className={label}>Your name<input required maxLength={40} className={input} {...bind("from")} /></label>
        <label className={label}>Message<textarea required maxLength={280} rows={3} className={`${input} resize-y`} {...bind("message")} /></label>
        <label className={label}>Plan
          <select className={input} {...bind("plan")}>
            {plans.filter((p) => p.id === "free" || (paymentsOn && p.id === "clean")).map((p) => <option key={p.id} value={p.id}>{p.label}, {p.price ? `₹${p.price}` : "free"}</option>)}
          </select>
        </label>
        {error && <p role="alert" className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent">{error}</p>}
        <Button disabled={busy} className="mt-1 w-full sm:w-auto sm:justify-self-start">{busy ? "Please wait" : f.plan === "free" ? "Wrap my gift" : "Pay with Razorpay"}</Button>
      </form>
    </div>
  );
}
