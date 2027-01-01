import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GiftBox from "@/components/motion/GiftBox";
import Reveal from "@/components/Reveal";
import TemplateArt from "@/components/TemplateArt";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { templates } from "@/config/templates";
import { absoluteUrl } from "@/config/site";
import { getPlan, planAllowsTheme, planForTheme } from "@/lib/plans";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = templates.find((x) => x.id === id);
  if (!t) return { title: "Design not found" };
  const title = `${t.name} design preview`;
  const description = `${t.note}. Preview the ${t.name} card inside a wrapped GiftNest box, then personalise it.`;
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/preview/${t.id}`) },
    openGraph: { title, description, url: absoluteUrl(`/preview/${t.id}`) },
  };
}

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = templates.find((x) => x.id === id);
  if (!t) notFound();
  const freePlan = getPlan("free");
  const lockedOnFree = Boolean(freePlan && !planAllowsTheme(freePlan, t.id));
  const unlockPlan = lockedOnFree ? planForTheme(t.id) : undefined;
  const freeNames = freePlan ? templates.filter((x) => planAllowsTheme(freePlan, x.id)).map((x) => x.name) : [];
  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute right-[-8rem] top-10 -z-10 size-[26rem] rounded-full border-[34px] border-soft/60" />
      <Section className="!py-10 md:!py-16">
        <Link href={`/occasions/${t.occasion}`} className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent">← All designs</Link>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-[.92fr_1.08fr] md:gap-8">
          <Reveal className="relative z-10">
            <span className="stamp">preview · {String(templates.indexOf(t) + 1).padStart(2, "0")}</span>
            <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl">{t.name}</h1>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">{t.note}. Tap the box to untie the ribbon and see exactly what they&apos;ll get.</p>
            <p className="mt-4 max-w-sm text-sm text-muted">Nothing is sent yet — this is just the dry run.</p>
            {lockedOnFree && unlockPlan && (
              <p className="mt-4 max-w-sm rounded-[0.9rem] border border-accent/40 bg-accent/10 px-3 py-2.5 text-sm leading-relaxed text-accent">
                <strong className="font-semibold">{t.name} is a {unlockPlan.name} design.</strong>{" "}
                {unlockPlan.comingSoon ? `${unlockPlan.name} is coming soon and this design is locked for now.` : `It isn't included on Free.`} Free includes {freeNames.join(", ")}.{" "}
                {unlockPlan.comingSoon ? `Join the ${unlockPlan.name} waitlist or pick a Free design.` : `Choose ${unlockPlan.name} to send this one.`}
              </p>
            )}
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              {lockedOnFree && unlockPlan && unlockPlan.comingSoon ? (
                <>
                  <ButtonLink href="/pricing#waitlist">Join the {unlockPlan.name} waitlist</ButtonLink>
                  <ButtonLink variant="outline" href={`/occasions/${t.occasion}`}>See Free designs</ButtonLink>
                </>
              ) : (
                <>
                  <ButtonLink href={lockedOnFree && unlockPlan ? `/create/${t.id}?plan=${unlockPlan.id}` : `/create/${t.id}`}>
                    {lockedOnFree && unlockPlan ? `Unlock ${t.name} with ${unlockPlan.name}` : "Personalise this design"}
                  </ButtonLink>
                  <ButtonLink variant="outline" href={`/occasions/${t.occasion}`}>See other designs</ButtonLink>
                </>
              )}
            </div>
          </Reveal>
          <Reveal variant="seal" delay={140} sequenceDone className="relative mx-auto w-full max-w-[26rem]">
            <span aria-hidden className="absolute inset-x-4 top-28 -z-10 h-[21rem] rotate-[4deg] rounded-paper bg-accent2/50 shadow-paper" />
            <span aria-hidden className="stamp absolute right-2 top-2 z-20 rotate-3">tap to unwrap</span>
            <div className="relative flex justify-center">
              <GiftBox key={t.id} occasion={t.occasion}>
                <div className="mx-auto w-72 max-w-full"><TemplateArt t={t} /></div>
              </GiftBox>
            </div>
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
