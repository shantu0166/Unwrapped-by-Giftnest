import Magnetic from "./motion/Magnetic";
import Reveal from "./Reveal";
import Waitlist from "./Waitlist";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { plans } from "@/lib/plans";

function priceParts(paise: number) {
  if (paise === 0) return { symbol: "", amount: "Free", label: "forever" };
  return { symbol: "\u20B9", amount: (paise / 100).toLocaleString("en-IN"), label: "/gift" };
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0" aria-hidden>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export default function Plans() {
  return (
    <div className="plans-grid">
      {plans.map((p, i) => {
        const price = priceParts(p.price);
        return (
          <Reveal key={p.id} variant="card" delay={i * 110} className="h-full min-w-0">
            <Magnetic className="h-full min-w-0">
              <Card
                id={p.id === "plus" ? "waitlist" : undefined}
                className="plan-card relative flex h-full min-h-[24rem] min-w-0 scroll-mt-24 flex-col overflow-visible p-5 sm:p-6 lg:p-7"
              >
                <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
                <span className="stamp stamp-flat">{p.price === 0 ? "always free" : p.comingSoon ? "coming soon" : "per gift"}</span>
                <h3 className="mt-5 text-3xl">{p.name}</h3>
                <p className="price-row mt-3" aria-label={`${price.symbol}${price.amount} ${price.label}`}>
                  {price.symbol && <span aria-hidden className="price-symbol">{price.symbol}</span>}
                  <span aria-hidden className="price-amount">{price.amount}</span>
                  <span aria-hidden className="price-label">{price.label}</span>
                </p>
                <ul className="mt-5 grid flex-1 content-start gap-2 text-sm text-muted">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                {p.comingSoon ? (
                  <div className="mt-6 grid gap-2">
                    <p className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.9rem] border-2 border-dashed border-fg/25 bg-bg/70 px-4 text-xs font-bold uppercase tracking-[0.12em] text-muted">
                      <LockIcon />
                      {p.name} · Coming soon
                    </p>
                    <Waitlist plan={p.name} />
                  </div>
                ) : (
                  <ButtonLink href="/occasions/newyear" variant="outline" className="mt-6 w-full">
                    {p.price === 0 ? "Start free" : `Get ${p.name}`}
                  </ButtonLink>
                )}
              </Card>
            </Magnetic>
          </Reveal>
        );
      })}
    </div>
  );
}
