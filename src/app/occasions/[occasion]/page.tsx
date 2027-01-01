import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import TemplateGrid from "@/components/TemplateGrid";
import ThemeScope from "@/components/ThemeScope";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { Empty } from "@/components/ui/States";
import { absoluteUrl } from "@/config/site";
import { templatesForOccasion } from "@/config/templates";
import { themes, type Occasion } from "@/config/themes";

export async function generateMetadata({ params }: { params: Promise<{ occasion: string }> }): Promise<Metadata> {
  const { occasion } = await params;
  if (!Object.hasOwn(themes, occasion)) return { title: "Occasion not found" };
  const theme = themes[occasion as Occasion];
  const title = theme.live ? `${theme.name} designs` : `${theme.name} gifts`;
  const description = theme.live
    ? `Hand-cut ${theme.name.toLowerCase()} paper-craft gift cards. Personalise one and send it as a link on WhatsApp.`
    : `${theme.name} gifts are coming soon to GiftNest. More card designs are ready to send now.`;
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/occasions/${occasion}`) },
    openGraph: { title, description, url: absoluteUrl(`/occasions/${occasion}`) },
  };
}

export default async function Page({ params }: { params: Promise<{ occasion: string }> }) {
  const { occasion } = await params;
  if (!Object.hasOwn(themes, occasion)) notFound();
  const theme = themes[occasion as Occasion];
  const count = templatesForOccasion(occasion as Occasion).length;
  return (
    <ThemeScope occasion={occasion as Occasion} className="min-h-[70vh]">
      <Section>
        <Link href="/occasions" className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent">← All occasions</Link>
        {theme.live ? (
          <>
            <div className="mt-8 max-w-3xl">
              <Reveal variant="tape">
                <span className="stamp">live now · {count} designs</span>
                <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl">{theme.name} designs</h1>
                <p className="mt-4 max-w-xl text-muted">Hand-cut cards in the {theme.name.toLowerCase()} palette. Tap one to preview it inside the gift box.</p>
              </Reveal>
            </div>
            <div className="skew-target mt-12 md:mt-16">
              <TemplateGrid occasion={occasion as Occasion} />
            </div>
          </>
        ) : (
          <div className="mt-10">
            <Empty title={`${theme.name} is coming soon`}>
              <p className="max-w-sm text-muted">This palette is still being cut and folded. Other card designs are ready to send right now.</p>
              <ButtonLink href="/occasions">See all occasions</ButtonLink>
            </Empty>
          </div>
        )}
      </Section>
    </ThemeScope>
  );
}
