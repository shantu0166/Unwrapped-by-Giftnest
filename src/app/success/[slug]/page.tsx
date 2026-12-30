import type { Metadata } from "next";
import SaveExtras from "@/components/SaveExtras";
import Share from "@/components/Share";
import SuccessChime from "@/components/SuccessChime";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { emptyReactionCounts } from "@/lib/extras-types";
import { getReactions } from "@/lib/extras";

export const metadata: Metadata = {
  title: "Your gift is ready",
  description: "Copy your GiftNest link or send it on WhatsApp. It opens with a ribbon to untie.",
  robots: { index: false, follow: false },
};

export default async function Success({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const counts = await getReactions(slug).catch(() => emptyReactionCounts());
  const total = counts.heart + counts.clap + counts.laugh;
  return (
    <main className="relative overflow-x-clip">
      <SuccessChime />
      <SaveExtras slug={slug} />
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
              <div className="paper-inner mt-6 rounded-[1rem] p-4 text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">reactions from them</p>
                {total > 0 ? (
                  <p className="mt-2 text-sm">
                    {counts.heart} love · {counts.clap} clap · {counts.laugh} laugh
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-muted">When they open your gift, their reactions will show up here.</p>
                )}
              </div>
              <ButtonLink variant="outline" href="/occasions/newyear" className="mt-8">Make another gift</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
