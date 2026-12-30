import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { absoluteUrl } from "@/config/site";

const title = "About";
const description = "Why GiftNest exists: hand-cut digital gifts you personalise and send in a link, made for the moments that deserve a little ceremony.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: { title, description, url: absoluteUrl("/about") },
};

export default function About() {
  return (
    <main className="relative overflow-x-clip">
      <Section className="!max-w-3xl !py-12">
        <Reveal>
          <span className="stamp">our little workshop</span>
          <h1 className="shimmer mb-6 mt-5 text-5xl sm:text-6xl">About GiftNest</h1>
          <div className="space-y-4 leading-relaxed text-muted">
            <p>GiftNest is a small independent project with one simple idea: the best gifts feel like a moment, not a notification.</p>
            <p>Instead of another message that scrolls by, we make hand-cut digital cards you can personalise, wrap in paper and send as a link. The other person opens it in their browser, unties the ribbon and finds the note you wrote inside.</p>
            <p>No app to install, no delivery to track and nothing to post. Just a link you can drop into WhatsApp and a little ceremony on the other side.</p>
            <p>GiftNest is free to start. Plus and Premium are in the works — with more themes, photos, music and longer-lived links — and you can join the waitlist from the pricing page whenever you are ready.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/occasions/newyear">Make a gift</ButtonLink>
            <ButtonLink variant="outline" href="/faq">Read the FAQ</ButtonLink>
          </div>
        </Reveal>
        <Reveal variant="card" delay={120} className="paper-card relative mt-10 rounded-[1.5rem] p-6 sm:p-8">
          <span aria-hidden className="tape -top-3 left-10 -rotate-6" />
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-semibold text-fg">Hand-wrapped</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">Every card is made to feel like paper, tape and ribbon — not a template.</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-fg">Sent in a link</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">Share it on WhatsApp or anywhere else. It opens in their browser, no app needed.</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-fg">Free to start</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">Wrap one gift with a basic theme. Add more when Plus and Premium arrive.</p>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
