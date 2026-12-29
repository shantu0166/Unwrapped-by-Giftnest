import Plans from "@/components/Plans";
import Reveal from "@/components/Reveal";
import Words from "@/components/motion/Words";
import { Section } from "@/components/ui/Card";

export const metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute right-[-8rem] top-8 -z-10 size-[26rem] rounded-full bg-accent2/55" />
      <Section className="!pb-10">
        <div className="grid items-end gap-6 md:grid-cols-[1.1fr_.9fr]">
          <Reveal variant="tape">
            <span className="stamp">simple pricing</span>
            <Words as="h1" text="Free to wrap. Simple to share." className="mt-5 text-5xl sm:text-6xl md:text-7xl" />
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-md leading-relaxed text-muted md:ml-auto md:text-right">Start free and send as many digital gifts as you like. If you'd rather not have our little credit on the card, there's a one-time upgrade.</p>
          </Reveal>
        </div>
      </Section>
      <Section className="!pt-4">
        <div className="kraft skew-target relative rounded-[2rem] border border-fg/10 px-5 py-10 shadow-paper sm:px-10 md:px-14">
          <span aria-hidden className="tape -top-4 left-12 -rotate-3 !bg-accent2" />
          <Reveal variant="card"><Plans /></Reveal>
        </div>
      </Section>
    </main>
  );
}
