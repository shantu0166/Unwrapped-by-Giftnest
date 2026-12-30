import Magnetic from "./motion/Magnetic";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { Card } from "./ui/Card";
import { formatPrice, plans } from "@/lib/plans";

export default function Plans() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((p, i) => (
        <Reveal key={p.id} variant="card" delay={i * 110} className="h-full">
          <Magnetic className="h-full">
            <Tilt className="h-full" max={7}>
              <Card className={`relative h-full ${i % 2 ? "tilt-r" : "tilt-l"}`}>
                <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
                <span className="stamp stamp-flat">{p.price === 0 ? "always free" : "per gift"}</span>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <h3 className="text-3xl">{p.name}</h3>
                  <p className="font-display text-4xl font-semibold leading-none text-accent">{formatPrice(p.price)}</p>
                </div>
                <ul className="mt-5 grid gap-2 text-sm text-muted">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Card>
            </Tilt>
          </Magnetic>
        </Reveal>
      ))}
    </div>
  );
}
