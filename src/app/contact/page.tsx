import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { absoluteUrl, contactEmail } from "@/config/site";

const title = "Contact";
const description = "Get in touch with GiftNest about a gift link, a payment, privacy or anything else. Email us and we'll help sort it out.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: { title, description, url: absoluteUrl("/contact") },
};

export default function Contact() {
  return (
    <main className="relative overflow-x-clip">
      <Section className="!max-w-2xl !py-12">
        <Reveal>
          <span className="stamp">say hello</span>
          <h1 className="shimmer mb-4 mt-5 text-5xl sm:text-6xl">Contact</h1>
          <p className="max-w-lg leading-relaxed text-muted">A gift that won&apos;t open, a question about a plan or just a note to say hi — email is the best way to reach us.</p>
        </Reveal>
        <Reveal variant="card" delay={120} className="paper-card relative mt-8 rounded-[1.5rem] p-6 sm:p-8">
          <span aria-hidden className="tape -top-3 left-10 -rotate-6" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Email us</p>
          <a href={`mailto:${contactEmail}`} className="mt-2 inline-block break-all font-display text-2xl font-semibold text-accent underline decoration-dashed underline-offset-4 sm:text-3xl">
            {contactEmail}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted">We read every message and reply as soon as we can, usually within a couple of working days.</p>
          <a
            href={`mailto:${contactEmail}`}
            className="btn-liquid mt-6 inline-flex min-h-12 items-center justify-center rounded-[0.9rem] bg-accent px-7 text-sm font-semibold tracking-tight text-onaccent shadow-stamp [--liquid:rgb(var(--accent2))] [--ripple:255_255_255] hover:text-[#1B1A17]"
          >
            Write to us
          </a>
        </Reveal>
        <Reveal delay={200} className="mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-muted">Helpful to include</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            <li>For a broken gift link: the full link from your chat, and what you see when you open it.</li>
            <li>For a payment question: the date, amount and the email you paid with — never send card numbers or passwords.</li>
            <li>For privacy requests: the gift link you would like deleted.</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink variant="outline" href="/faq">Browse the FAQ</ButtonLink>
            <ButtonLink variant="outline" href="/privacy">Privacy</ButtonLink>
          </div>
          <p className="mt-6 text-xs text-muted">
            Looking for a quick answer? The{" "}
            <Link href="/faq" className="font-semibold text-accent underline decoration-dashed underline-offset-4">
              FAQ
            </Link>{" "}
            covers links, plans and deleting your data.
          </p>
        </Reveal>
      </Section>
    </main>
  );
}
