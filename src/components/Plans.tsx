import Magnetic from "./motion/Magnetic";
import { Card } from "./ui/Card";
import { paymentsOn, plans } from "@/config/site";

export default function Plans() {
  return (
    <div className="grid gap-6 sm:grid-cols-[1.05fr_.95fr] lg:max-w-3xl">
      {plans.filter((p) => p.id === "free" || (paymentsOn && p.id === "clean")).map((p, i) => (
        <Magnetic key={p.id}>
          <Card className={`relative ${i % 2 ? "tilt-r" : "tilt-l"}`}>
            <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
            <span className="stamp stamp-flat">{i === 0 ? "always free" : "one-time"}</span>
            <div className="mt-5 flex items-end justify-between gap-4">
              <h3 className="text-3xl">{p.label}</h3>
              <p className="font-display text-4xl font-semibold leading-none text-accent">{p.price ? `₹${p.price}` : "Free"}</p>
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
        </Magnetic>
      ))}
    </div>
  );
}
