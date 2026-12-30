import Countdown from "./Countdown";
import Reveal from "./Reveal";
import { ButtonLink } from "./ui/Button";
import { Section } from "./ui/Card";

export default function WrappedTeaser({ openAt, year, closedYear }: { openAt: number; year: number; closedYear?: number }) {
  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-20 -z-10 size-[26rem] -translate-x-1/2 rounded-full border-[34px] border-accent2/30" />
      <Section className="!max-w-2xl !py-12 text-center md:!py-16">
        <Reveal variant="seal">
          <span className="stamp">giftnest wrapped</span>
          <h1 className="mt-5 text-5xl leading-[0.95] sm:text-6xl">
            <span className="shimmer">Your year, unwrapped.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
            {closedYear
              ? `Wrapped ${closedYear} has been put away for the year. The next Wrapped opens on 26 December — keep wrapping in the meantime.`
              : `GiftNest Wrapped ${year} opens on 26 December. A little recap of the gifts you sent, the smiles they caused and the moments in between.`}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="paper-card relative mx-auto mt-10 max-w-lg rounded-[1.5rem] p-6 sm:p-8">
            <span aria-hidden className="tape -top-3 left-10 -rotate-6" />
            <span aria-hidden className="tape tape-soft -top-3 right-10 rotate-6" />
            <Countdown
              target={openAt}
              title={`Wrapped ${year} opens in`}
              doneTitle={`Wrapped ${year} is ready`}
              doneSubtitle="Refresh the page to unwrap your year."
              celebrate={false}
              tickSound
            />
            <p className="mt-5 text-xs text-muted">Opens 26 December, India Standard Time. Free to view, just like a gift from us.</p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/occasions/newyear">Wrap a gift</ButtonLink>
            <ButtonLink variant="outline" href="/wrapped">Check Wrapped</ButtonLink>
          </div>
          <p className="mt-4 text-xs text-muted">Want a sneak peek? Preview is available to the GiftNest team.</p>
        </Reveal>
      </Section>
    </main>
  );
}
