import type { Metadata } from "next";
import Link from "next/link";
import GiftLock from "@/components/GiftLock";
import GiftReveal from "@/components/GiftReveal";
import Reveal from "@/components/Reveal";
import ThemeScope from "@/components/ThemeScope";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { Empty } from "@/components/ui/States";
import { isOccasion } from "@/config/occasions";
import { absoluteUrl } from "@/config/site";
import { templates, type Template } from "@/config/templates";
import type { Occasion } from "@/config/themes";
import { EMPTY_EXTRAS } from "@/lib/extras-types";
import { getExtras } from "@/lib/extras";
import { getPlan } from "@/lib/plans";
import type { SoundName } from "@/lib/sound";
import { getGift } from "@/lib/store";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const title = "You've got a gift";
  const description = "Someone wrapped you a little something on GiftNest. Open the link, untie the ribbon and see what's inside.";
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: absoluteUrl(`/g/${slug}`) },
    openGraph: { title, description, url: absoluteUrl(`/g/${slug}`), type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const OCCASION_SOUND: Record<Occasion, SoundName> = {
  birthday: "pop",
  anniversary: "chime",
  thankyou: "chime",
  congratulations: "pop",
  festival: "fireworks",
  friendship: "pop",
  love: "chime",
  apology: "chime",
  getwell: "chime",
  newyear: "fireworks",
};

function Expired({ date }: { date?: string }) {
  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[22rem] -translate-x-1/2 rounded-full bg-accent2/35 blur-sm" />
      <Section className="!max-w-lg !py-16">
        <div className="paper-card relative mx-auto rounded-[1.5rem] p-8 text-center sm:p-10">
          <span aria-hidden className="tape -top-3 left-10 -rotate-6" />
          <span className="stamp">sealed for now</span>
          <h1 className="mt-5 text-4xl sm:text-5xl">This gift has expired</h1>
          <p className="mx-auto mt-4 max-w-sm leading-relaxed text-muted">
            Some surprises have a season. This link closed{date ? ` on ${date}` : ""}, but the thought still counts.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/occasions">Wrap a new gift</ButtonLink>
            <ButtonLink variant="outline" href="/">Back home</ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}

export default async function GiftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = await getGift(slug);
  const t = g && templates.find((x) => x.id === g.template);

  if (!g || !t)
    return (
      <main>
        <Empty title="This gift isn't available">
          <p className="text-muted">The link may be incomplete or expired.</p>
          <ButtonLink href="/occasions">Make a gift</ButtonLink>
        </Empty>
      </main>
    );

  const expiresAt = new Date(g.expires_at).getTime();
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    const date = Number.isFinite(expiresAt)
      ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(expiresAt)
      : undefined;
    return <Expired date={date} />;
  }

  if (!g.paid || g.status !== "active")
    return (
      <main>
        <Empty title="This gift isn't available">
          <p className="text-muted">This gift is still waiting to be wrapped and paid for.</p>
          <ButtonLink href="/occasions">Make a gift</ButtonLink>
        </Empty>
      </main>
    );

  const plan = getPlan(g.plan);
  const extras = await getExtras(slug).catch(() => EMPTY_EXTRAS);
  const mood = isOccasion(extras.mood) ? extras.mood : t.occasion;
  const art = { ...t, greeting: `Dear ${g.to_name},`, message: `${g.message} From ${g.from_name}` } as unknown as Template;

  return (
    <ThemeScope occasion={mood} ambient className="relative overflow-x-clip">
      <main className="relative overflow-x-clip">
        <span aria-hidden className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[24rem] -translate-x-1/2 rounded-full bg-accent2/45 blur-sm" />
        <span aria-hidden className="pointer-events-none absolute right-[-6rem] top-64 -z-10 size-72 rounded-full border-[22px] border-soft/70" />
        <Section className="!max-w-xl !py-12 text-center md:!py-16">
          <GiftLock unlockAt={extras.unlockAt} toName={g.to_name}>
            <Reveal>
              <span className="stamp">a parcel for you</span>
              <h1 className="mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">{g.to_name}, this is for you</h1>
            </Reveal>
            <Reveal variant="seal" delay={140} sequenceDone>
              <GiftReveal
                art={art}
                seed={slug}
                slug={slug}
                branded={Boolean(plan?.limits.badge)}
                occasion={mood}
                moodSound={OCCASION_SOUND[mood]}
                timeline={extras.timeline}
                lookingForward={extras.lookingForward}
              />
            </Reveal>
          </GiftLock>
        </Section>
        <footer className="pb-10 text-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-xs font-bold uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
          >
            Made with GiftNest
          </Link>
        </footer>
      </main>
    </ThemeScope>
  );
}
