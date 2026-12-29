import Link from "next/link";
import { templates } from "@/config/templates";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import TemplateArt from "./TemplateArt";

export default function TemplateGrid() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-7 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
      {templates.map((t, i) => (
        <li key={t.id} className={`${i % 3 === 1 ? "lg:mt-12" : ""} ${i === 4 ? "lg:-mt-6" : ""}`}>
          <Reveal variant="card" delay={i * 70}>
            <Link href={`/preview/${t.id}`} className="group block">
              <div className={i % 2 ? "tilt-r" : "tilt-l"}>
                <Tilt>
                  <TemplateArt t={t} />
                </Tilt>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-2 px-1">
                <h3 className="text-2xl transition-colors group-hover:text-accent">{t.name}</h3>
                <span className="shrink-0 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-accent">0{i + 1}</span>
              </div>
              <p className="mt-1 px-1 text-sm text-muted">{t.note}</p>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
