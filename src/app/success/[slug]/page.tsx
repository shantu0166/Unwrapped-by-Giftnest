import Share from "@/components/Share";
import SuccessChime from "@/components/SuccessChime";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";

export default async function Success({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <main className="relative overflow-x-clip">
      <SuccessChime />
      <span aria-hidden className="pointer-events-none absolute right-[-8rem] top-16 -z-10 size-96 rounded-full border-[30px] border-soft/60" />
      <Section className="!max-w-lg !py-12 md:!py-16">
        <Reveal variant="seal">
          <div className="relative mx-auto max-w-md">
            <span aria-hidden className="tape -top-3 left-8 -rotate-6" />
            <span aria-hidden className="tape tape-soft -top-3 right-8 rotate-6" />
            <div className="paper-card relative rounded-[1.5rem] p-7 sm:p-9">
              <span className="stamp">all wrapped</span>
              <h1 className="mt-5 text-4xl sm:text-5xl">Your gift is ready.</h1>
              <p className="mt-3 leading-relaxed text-muted">Copy the link or send it straight on WhatsApp. It opens with a ribbon to untie.</p>
              <Share slug={slug} />
              <ButtonLink variant="outline" href="/occasions/newyear" className="mt-8">Make another gift</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
