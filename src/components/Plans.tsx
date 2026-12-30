import Magnetic from "./motion/Magnetic";
import Reveal from "./Reveal";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { plans } from "@/lib/plans";

function priceParts(paise: number) {
  if (paise === 0) return { symbol: "", amount: "Free", label: "forever" };
  return { symbol: "\u20B9", amount: (paise / 100).toLocaleString("en-IN"), label: "/gift" };
}

export default function Plans() {
  return (
    <div className="plans-grid">
      {plans.map((p, i) => {
        const price = priceParts(p.price);
        return (
          <Reveal key={p.id} variant="card" delay={i * 110} className="h-full min-w-0">
            <Magnetic className="h-full min-w-0">
              <Card className="plan-card relative flex h-full min-h-[24rem] min-w-0 flex-col overflow-visible p-6 sm:p-8">
                <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
                <span className="stamp stamp-flat">{p.price === 0 ? "always free" : "per gift"}</span>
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
                <ButtonLink
                  href="/occasions/newyear"
                  variant={p.id === "plus" ? "solid" : "outline"}
                  className="mt-auto w-full"
                >
                  {p.price === 0 ? "Start free" : `Get ${p.name}`}
                </ButtonLink>
              </Card>
            </Magnetic>
          </Reveal>
        );
      })}
    </div>
  );
}
