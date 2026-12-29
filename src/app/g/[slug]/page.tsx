import GiftReveal from "@/components/GiftReveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { Empty } from "@/components/ui/States";
import { templates, type Template } from "@/config/templates";
import { getGift } from "@/lib/store";

export const metadata = { title: "You've got a gift", robots: { index: false, follow: false } };

export default async function GiftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = await getGift(slug);
  const t = g && templates.find((x) => x.id === g.template);

  if (!g || !t)
    return (
      <main>
        <Empty title="This gift isn't available">
          <p className="text-muted">The link may be incomplete or expired.</p>
          <ButtonLink href="/occasions/newyear">Make a gift</ButtonLink>
        </Empty>
      </main>
    );

  const art = { ...t, greeting: `Dear ${g.to_name},`, message: `${g.message} From ${g.from_name}` } as unknown as Template;

  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[24rem] -translate-x-1/2 rounded-full bg-accent2/45 blur-sm" />
      <span aria-hidden className="pointer-events-none absolute right-[-6rem] top-64 -z-10 size-72 rounded-full border-[22px] border-soft/70" />
      <Section className="!max-w-xl !py-12 text-center md:!py-16">
        <span className="stamp">a parcel for you</span>
        <h1 className="mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">{g.to_name}, this is for you</h1>
        <GiftReveal art={art} seed={slug} branded={g.plan === "free"} />
      </Section>
    </main>
  );
}
