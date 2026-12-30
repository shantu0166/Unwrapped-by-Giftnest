import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { absoluteUrl, contactEmail } from "@/config/site";

const title = "FAQ";
const description = "Answers about GiftNest gifts: how links work, how long they stay open, plans, photos, music, privacy and deleting your data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/faq") },
  openGraph: { title, description, url: absoluteUrl("/faq") },
};

const faqs: [string, string][] = [
  [
    "Does the other person need an app?",
    "No. The gift opens in their phone's browser from a link — there is nothing to install and no account to make.",
  ],
  [
    "Is anything delivered to their home?",
    "No. GiftNest gifts are digital only, so there is nothing to post or wait for. You share the link and they open it whenever they like.",
  ],
  [
    "How much does GiftNest cost?",
    "GiftNest is free to start: one gift with a basic wrap theme and a text message. Plus and Premium are coming soon — you can join the waitlist from the pricing page to hear when they open.",
  ],
  [
    "How long does a gift link stay open?",
    "Free gift links stay open for 7 days. When paid plans launch, Plus links will stay open for 90 days and Premium links for 1 year.",
  ],
  [
    "Do I need an account?",
    "No. Pick a design, personalise it and share the link. You do not need to sign up or remember a password.",
  ],
  [
    "Can I add photos, music or video?",
    "Not yet. Free gifts are text messages only. Photo and music messages are planned for Plus, and video, custom animations and password protection for Premium — both are on the waitlist for now.",
  ],
  [
    "Why do Plus and Premium say coming soon?",
    "We are still finishing the paid features. The Free flow works end to end today, and the pricing page lets you join the waitlist for the rest.",
  ],
  [
    "Can I edit a gift after sending it?",
    "Gifts cannot be edited once they are created. If you need to change something, make a new gift and share the new link instead.",
  ],
  [
    "What happens when a gift expires?",
    "The link shows a friendly expired note instead of the gift. Free links last 7 days, so share them before the clock runs out.",
  ],
  [
    "How do I delete my data?",
    "You can erase your Wrapped activity anytime with “Delete my data” on the Wrapped page. To have a gift deleted, email us with the gift link.",
  ],
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function Faq() {
  return (
    <main className="relative overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Section className="!max-w-3xl !py-12">
        <Reveal>
          <span className="stamp">good to know</span>
          <h1 className="shimmer mb-4 mt-5 text-5xl sm:text-6xl">FAQ</h1>
          <p className="max-w-xl leading-relaxed text-muted">Everything you might want to know before wrapping a gift — or opening one.</p>
        </Reveal>
        <div className="mt-8">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={Math.min(i, 5) * 70} variant="tape">
              <details className="group border-b border-fg/15 py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span>{q}</span>
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-fg/25 text-lg leading-none text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-muted">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal className="paper-card relative mt-10 rounded-[1.5rem] p-6 sm:p-8">
          <span aria-hidden className="tape -top-3 right-10 rotate-6" />
          <p className="font-display text-2xl font-semibold">Still have a question?</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Write to{" "}
            <a href={`mailto:${contactEmail}`} className="font-semibold text-accent underline decoration-dashed underline-offset-4">
              {contactEmail}
            </a>{" "}
            or visit the{" "}
            <Link href="/contact" className="font-semibold text-accent underline decoration-dashed underline-offset-4">
              contact page
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/occasions/newyear">Make a gift</ButtonLink>
            <ButtonLink variant="outline" href="/pricing">See plans</ButtonLink>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
