import Magnetic from "./motion/Magnetic";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { formatPrice, plans } from "@/lib/plans";

export default function Plans() {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-3">
      {plans.map((p, i) => (
        <Reveal key={p.id} variant="card" delay={i * 110} className="h-full">
          <Magnetic className="h-full">
            <Tilt className="h-full overflow-visible" max={7}>
              <Card className={`relative flex h-full min-h-[24rem] flex-col overflow-visible p-6 sm:p-8 ${i % 2 ? "tilt-r" : "tilt-l"}`}>
                <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
                <span className="stamp stamp-flat">{p.price === 0 ? "always free" : "per gift"}</span>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
                  <h3 className="min-w-0 text-3xl">{p.name}</h3>
                  <div className="min-w-0 max-w-full [overflow-wrap:anywhere]">
                    <p className="flex flex-wrap items-baseline justify-end gap-x-1.5 gap-y-0.5 font-display font-semibold leading-none text-accent">
                      <span className="min-w-0 [overflow-wrap:anywhere]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}>{formatPrice(p.price)}</span>
                      <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{p.price === 0 ? "forever" : "/ gift"}</span>
                    </p>
                  </div>
                </div>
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
            </Tilt>
          </Magnetic>
        </Reveal>
      ))}
    </div>
  );
}
