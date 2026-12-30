"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import CountUp from "@/components/motion/CountUp";
import FloatingGiftBox from "@/components/motion/FloatingGiftBox";
import GiftBox from "@/components/motion/GiftBox";
import RibbonUntie from "@/components/motion/RibbonUntie";
import Magnetic from "@/components/motion/Magnetic";
import Parallax from "@/components/motion/Parallax";
import ProximityHeading from "@/components/motion/ProximityHeading";
import Words from "@/components/motion/Words";
import Plans from "@/components/Plans";
import Reveal from "@/components/Reveal";
import TemplateArt from "@/components/TemplateArt";
import TemplateGrid from "@/components/TemplateGrid";
import { chime } from "@/components/chime";
import { ButtonLink } from "@/components/ui/Button";
import { Card, Section } from "@/components/ui/Card";
import { contactEmail } from "@/config/site";
import { templates } from "@/config/templates";
import { basicThemeIds } from "@/lib/plans";
import { NEW_YEAR_2027 } from "@/lib/time";

const faqs = [
  ["Does the other person need an app?", "No. The gift opens in their phone's browser from a link."],
  ["Is anything delivered to their home?", "No. GiftNest gifts are digital only — nothing to post or wait for."],
  ["Can I send gifts now?", "Yes. Pick a design, personalise it and share the link."],
];

const perks = ["Free to start", "No app needed", "Opens in their browser"];

const steps = [
  ["01", "Pick a card", "Choose from six paper-craft designs — wax seals, hand-tied bows and marigold garlands."],
  ["02", "Make it theirs", "Add their name, your name and a note. The card updates live as you type."],
  ["03", "Send the link", "Share it on WhatsApp. They tap the box, the ribbon slips off and the gift unfolds."],
];

const ribbonWords = ["Hand-wrapped digital gifts", "Six paper-craft cards", "Sent on WhatsApp", "Free to start", "No app needed", "Wrapped by GiftNest"];

const HeroGift = dynamic(() => import("@/components/motion/HeroGift"), { ssr: false });

export default function Page() {
  return (
    <main className="relative overflow-x-clip">
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <Parallax speed={0.14} className="absolute -left-24 top-24">
            <span className="block size-72 rounded-full border-[28px] border-soft/60 sm:size-[26rem]" />
          </Parallax>
          <Parallax speed={-0.1} className="absolute right-[-8rem] top-[-6rem]">
            <span className="block size-[26rem] rounded-full bg-accent2/70 sm:size-[34rem]" />
          </Parallax>
          <Parallax speed={0.2} className="absolute bottom-[4%] left-[38%] hidden lg:block">
            <span className="block h-44 w-72 -rotate-6 rounded-paper bg-soft/60" />
          </Parallax>
          <FloatingGiftBox className="left-[3%] top-[48%] opacity-90" speed={0.24} rotate={-9} scale={0.9} delay={0.5} />
          <FloatingGiftBox className="right-[4%] top-[16%] opacity-90" speed={-0.16} rotate={8} scale={0.78} delay={0.7} />
          <span className="dotted-paper absolute inset-x-0 top-0 h-44 opacity-40" />
        </div>

        <Section className="!py-12 md:!py-20 lg:!py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-4">
            <div className="relative z-10">
              <Reveal>
                <span className="stamp">New Year 2027 · paper-craft gifts</span>
              </Reveal>
              <ProximityHeading
                as="h1"
                lines={["Wrap a little", "joy. Send it", "in a link."]}
                accentWords={["joy."]}
                className="mt-6 font-display text-[clamp(3.3rem,9.5vw,7rem)] font-semibold leading-[0.84] tracking-[-0.05em]"
              />
              <Reveal delay={220}>
                <p className="mb-0 mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                  Hand-cut digital gifts for the new year. Pick a card, make it theirs and send it on WhatsApp. Free to start.
                </p>
              </Reveal>

              <Reveal delay={300} className="mt-8">
                <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-muted">Countdown to 2027</span>
                <div className="mt-3">
                  <Countdown target={NEW_YEAR_2027} title="Time left until New Year 2027 in India Standard Time" tickSound />
                </div>
              </Reveal>

              <Reveal delay={380} className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/occasions/newyear" className="min-h-14 px-8 text-base">Make a gift</ButtonLink>
                <ButtonLink variant="outline" href="#designs" className="min-h-14 px-7 text-base">Peek at the designs</ButtonLink>
              </Reveal>

              <ul className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-muted">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 rounded-md border border-dashed border-fg/30 bg-surface/60 px-2.5 py-1">
                    <span className="size-1.5 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>

              <Reveal delay={460} className="mt-8">
                <dl className="flex flex-wrap gap-x-8 gap-y-4">
                  {[
                    [6, "paper-craft cards"],
                    [3, "simple plans"],
                    [1, "link to send"],
                  ].map(([n, label]) => (
                    <div key={label} className="flex items-baseline gap-2">
                      <dt className="font-display text-3xl font-semibold leading-none text-accent">
                        <CountUp to={n as number} pad={2} />
                      </dt>
                      <dd className="text-xs font-semibold leading-tight text-muted">{label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <Reveal variant="seal" delay={180} className="relative z-0">
              <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center pb-4">
                <RibbonUntie className="-top-4" />
                <span aria-hidden className="stamp absolute left-0 top-4 z-20 -rotate-6">hand-wrapped</span>
                <span aria-hidden className="stamp absolute bottom-24 right-0 z-20 rotate-3">free to start</span>
                <Parallax speed={0.12} className="pointer-events-none absolute inset-x-6 top-24 -z-10 h-[20rem]">
                  <span className="block h-full w-full rotate-[5deg] rounded-paper bg-soft/85 shadow-paper" />
                </Parallax>
                <Parallax speed={-0.08} className="pointer-events-none absolute inset-x-9 top-20 -z-10 h-[20rem]">
                  <span className="block h-full w-full -rotate-[4deg] rounded-paper border border-fg/10 bg-surface/95 shadow-paper" />
                </Parallax>
                <div className="relative flex w-full justify-center">
                  <HeroGift className="w-full">
                    <GiftBox occasion="newyear" onOpen={chime}>
                      <div className="mx-auto w-56 sm:w-64"><TemplateArt t={templates[0]} /></div>
                    </GiftBox>
                  </HeroGift>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>
      </section>

      <div aria-hidden className="relative left-1/2 w-[104vw] -translate-x-1/2 -rotate-[1.3deg] overflow-hidden border-y border-fg/15 bg-accent py-3 text-onaccent">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.26em]">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center gap-8">
              {ribbonWords.map((w) => (
                <span key={w} className="flex items-center gap-8">
                  {w}
                  <span className="inline-block size-2 rotate-45 bg-onaccent/60" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Section className="!pt-16 md:!pt-24">
        <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-14">
          <Reveal variant="tape" className="relative lg:sticky lg:top-28 lg:self-start">
            <span className="stamp">how it works</span>
            <Words as="h2" text="Three little steps. One very good surprise." className="mt-5 text-4xl md:text-5xl" />
            <p className="mt-5 max-w-sm leading-relaxed text-muted">No app, no delivery wait. Just a link that opens like a present.</p>
            <svg aria-hidden viewBox="0 0 180 70" className="mt-8 hidden h-16 w-44 text-accent lg:block" fill="none">
              <path d="M6 12 C 60 4, 118 14, 148 46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
              <path d="M132 44 l18 4 l-8 -16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Reveal>

          <div className="skew-target grid gap-5 sm:gap-6">
            {steps.map(([n, title, body], i) => (
              <Reveal key={n} variant={i % 2 ? "seal" : "tape"} delay={i * 90} className={i === 1 ? "sm:ml-10 lg:ml-16" : i === 2 ? "sm:ml-4" : ""}>
                <Magnetic>
                  <Card className={`relative ${i % 2 ? "tilt-r" : "tilt-l"}`}>
                    <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 ${i % 2 ? "right-8 rotate-6" : "left-8 -rotate-6"}`} />
                    <div className="flex items-start gap-5">
                      <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-accent/60 font-display text-xl font-semibold text-accent">{n}</span>
                      <div>
                        <h3 className="text-2xl md:text-3xl">{title}</h3>
                        <p className="mt-2 max-w-md leading-relaxed text-muted">{body}</p>
                      </div>
                    </div>
                  </Card>
                </Magnetic>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="designs" className="relative scroll-mt-24 !pt-16 md:!pt-24">
        <div className="grid items-end gap-6 md:grid-cols-[1.1fr_.9fr] md:gap-12">
          <Reveal variant="tape">
            <span className="stamp">six designs</span>
            <Words as="h2" text="Six paper-craft cards to unwrap." className="mt-5 text-4xl sm:text-5xl md:text-6xl" />
          </Reveal>
          <Reveal delay={120} className="md:pb-2">
            <p className="max-w-md text-muted md:ml-auto md:text-right">Tap any card to preview it inside the gift box, then make it theirs.</p>
            <p className="mt-3 max-w-md font-display text-lg font-semibold md:ml-auto md:text-right">{basicThemeIds.length} free to start, all {templates.length} on Plus.</p>
          </Reveal>
        </div>
        <div className="skew-target mt-10 md:mt-16">
          <TemplateGrid />
        </div>
      </Section>

      <Section className="!pt-12 md:!pt-16">
        <div className="kraft skew-target relative rounded-[2rem] border border-fg/10 px-5 py-12 shadow-paper sm:px-10 md:px-14 md:py-16">
          <span aria-hidden className="tape -top-4 left-10 -rotate-3 !bg-accent2" />
          <span aria-hidden className="tape tape-soft -bottom-4 right-12 rotate-2 !bg-accent2" />
          <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <Reveal variant="tape">
              <span className="stamp bg-bg">simple pricing</span>
              <Words as="h2" text="Start free. Add more when you like." className="mt-5 text-4xl md:text-5xl" />
              <p className="mt-4 max-w-sm leading-relaxed text-muted">Begin with a free wrapped gift. Step up to Plus or Premium when you want every theme, photos, music or a longer link.</p>
            </Reveal>
            <Reveal delay={120} variant="card">
              <Plans />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="!max-w-5xl">
        <div className="grid gap-10 md:grid-cols-[.78fr_1.22fr] md:gap-14">
          <Reveal variant="tape">
            <span className="stamp">good to know</span>
            <Words as="h2" text="Questions, answered." className="mt-5 text-4xl md:text-5xl" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Still curious? Write to <a href={`mailto:${contactEmail}`} className="font-semibold text-accent underline decoration-dashed underline-offset-4">{contactEmail}</a>
            </p>
          </Reveal>
          <div>
            {faqs.map(([q, a], i) => (
              <Reveal key={q} delay={i * 90} variant="tape">
                <details className="group border-b border-fg/15 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span>{q}</span>
                    <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-fg/25 text-lg leading-none text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 pr-10 leading-relaxed text-muted">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="!pb-24 !pt-4 md:!pb-32">
        <Reveal variant="liquid">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-fg bg-accent px-6 py-14 text-center text-onaccent shadow-stamp sm:px-12 md:py-20">
            <Parallax speed={0.16} className="pointer-events-none absolute -left-10 -top-10">
              <span className="block size-40 rounded-full border-[14px] border-accent2/70" />
            </Parallax>
            <Parallax speed={-0.12} className="pointer-events-none absolute -bottom-14 -right-8">
              <span className="block size-48 rounded-full border-[16px] border-soft/50" />
            </Parallax>
            <span className="stamp stamp-light">ready when you are</span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold sm:text-5xl md:text-6xl">Someone you know deserves a little parcel in their chat.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink variant="gold" href="/occasions/newyear">Make a gift</ButtonLink>
              <Link href="/pricing" className="inline-flex min-h-12 items-center justify-center rounded-[0.9rem] border-2 border-onaccent/70 px-7 text-sm font-semibold tracking-tight text-onaccent transition-colors hover:border-onaccent hover:bg-onaccent/10">See pricing</Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
