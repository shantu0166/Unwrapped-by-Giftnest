import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Customise from "@/components/Customise";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui/Card";
import { templates } from "@/config/templates";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = templates.find((x) => x.id === id);
  if (!t) return { title: "Design not found" };
  const title = `Personalise ${t.name}`;
  const description = `Add names and a message to the ${t.name} card from GiftNest. Free to start.`;
  return { title, description, robots: { index: false, follow: true } };
}

export default async function Create({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ plan?: string }>;
}) {
  const { id } = await params;
  const { plan } = await searchParams;
  const t = templates.find((x) => x.id === id);
  if (!t) notFound();
  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute left-[-10rem] top-24 -z-10 size-96 rounded-full border-[30px] border-accent2/40" />
      <Section className="!py-10 md:!py-16">
        <Link href={`/preview/${t.id}`} className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent">← Back to preview</Link>
        <Reveal className="mb-10 mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="stamp">make it yours · {t.name}</span>
            <h1 className="mt-5 text-5xl sm:text-6xl">Wrap it up.</h1>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">Names, a note and a plan. The preview on the left keeps up as you type.</p>
        </Reveal>
        <Reveal delay={120} sequenceDone><Customise t={t} initialPlan={plan} /></Reveal>
      </Section>
    </main>
  );
}
