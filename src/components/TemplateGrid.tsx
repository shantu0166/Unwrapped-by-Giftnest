import Link from "next/link";
import { templates } from "@/config/templates";
import { getPlan, planAllowsTheme } from "@/lib/plans";
import CountUp from "./motion/CountUp";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import TemplateArt from "./TemplateArt";

function LockBadge() {
  return (
    <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-fg/20 bg-surface/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-fg shadow-sm backdrop-blur-sm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3" aria-hidden>
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
      Plus
    </span>
  );
}

export default function TemplateGrid() {
  const freePlan = getPlan("free");
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-7 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
      {templates.map((t, i) => {
        const locked = !freePlan || !planAllowsTheme(freePlan, t.id);
        return (
          <li key={t.id} className={`${i % 3 === 1 ? "lg:mt-12" : ""} ${i === 4 ? "lg:-mt-6" : ""}`}>
            <Reveal variant="card" delay={i * 70}>
              <Link href={`/preview/${t.id}`} className="group block">
                <div className={i % 2 ? "tilt-r" : "tilt-l"}>
                  <Tilt>
                    <TemplateArt t={t} />
                    {locked && <LockBadge />}
                  </Tilt>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2 px-1">
                  <h3 className="text-2xl transition-colors group-hover:text-accent">{t.name}</h3>
                  <span className="shrink-0 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                    <CountUp to={i + 1} pad={2} />
                  </span>
                </div>
                <p className="mt-1 px-1 text-sm text-muted">{t.note}</p>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
