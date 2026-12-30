import type { Metadata } from "next";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import Reveal from "@/components/Reveal";
import ThemeScope from "@/components/ThemeScope";
import Tilt from "@/components/Tilt";
import Words from "@/components/motion/Words";
import { Section } from "@/components/ui/Card";
import { absoluteUrl } from "@/config/site";
import { themes, type Occasion } from "@/config/themes";

const title = "Occasions";
const description = "Hand-wrapped digital gifts for New Year, birthdays, anniversaries, Diwali and more. Pick an occasion and send a link.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/occasions") },
  openGraph: { title, description, url: absoluteUrl("/occasions") },
};

const notes: Record<Occasion, string> = {
  newyear: "Ribbons, wax seals and marigold for the first minute of the year.",
  sankranti: "Paper kites and warm til laddoo colours.",
  valentine: "Coral seals and a hand-cut heart or two.",
  holi: "Confetti in every colour of a powder cloud.",
  rakhi: "A hand-tied thread, folded into a card.",
  diwali: "Marigold garlands and little clay lamps.",
  birthday: "Wrapped paper, candles and a woven bow.",
  anniversary: "A quiet letter in wax and gold.",
  thankyou: "A small note of thanks, wrapped in green and marigold.",
};

const listed: Occasion[] = ["newyear", "sankranti", "valentine", "holi", "rakhi", "diwali", "birthday", "anniversary"];

export default function Occasions() {
  return (
    <main className="relative overflow-x-clip">
      <Section className="!pb-8">
        <div className="grid items-end gap-6 md:grid-cols-[1.1fr_.9fr]">
          <Reveal variant="tape">
            <span className="stamp">pick a moment</span>
            <Words as="h1" text="Occasions, wrapped by hand." className="mt-5 text-5xl sm:text-6xl md:text-7xl" />
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-md text-muted md:ml-auto md:text-right">Each occasion gets its own paper palette. New Year is live now — the rest are on the craft table.</p>
          </Reveal>
        </div>
      </Section>
      <Section className="!pt-8">
        <ul className="skew-target grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listed.map((o, i) => (
            <li key={o} className={`${i % 3 === 1 ? "lg:mt-10" : ""} ${i % 2 ? "tilt-r" : "tilt-l"}`}>
              <Reveal variant="card" delay={i * 60}>
                <Magnetic>
                <Link href={`/occasions/${o}`} className="group block">
                  <Tilt max={9}>
                  <ThemeScope occasion={o} className="paper-card relative overflow-hidden rounded-paper p-6 pt-7 transition-transform duration-300 group-hover:-translate-y-1">
                    <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 left-1/2 w-20 -translate-x-1/2 -rotate-3`} />
                    <span className="stamp stamp-flat">{themes[o].live ? "live now" : "coming soon"}</span>
                    <h2 className="mt-5 text-3xl leading-[1.02] group-hover:text-accent">{themes[o].name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{notes[o]}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                      {themes[o].live ? "See designs" : "On the craft table"}
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                    <span aria-hidden className="absolute -bottom-10 -right-8 size-28 rounded-full border-[10px] border-accent/20" />
                  </ThemeScope>
                  </Tilt>
                </Link>
                </Magnetic>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
