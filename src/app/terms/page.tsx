import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui/Card";
import { absoluteUrl, contactEmail } from "@/config/site";

const title = "Terms";
const description = "The simple terms for using GiftNest to create and share digital greeting gifts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/terms") },
  openGraph: { title, description, url: absoluteUrl("/terms") },
};

export default function Terms() {
  return (
    <main>
      <Section className="!max-w-2xl !py-12">
        <Reveal>
          <span className="stamp">the fine print</span>
          <h1 className="shimmer mb-6 mt-5 text-5xl sm:text-6xl">Terms</h1>
          <div className="space-y-4 leading-relaxed text-muted">
            <p>GiftNest makes digital greeting links. Nothing physical is delivered.</p>
            <p>Don&apos;t use it to send abusive, hateful, misleading or unlawful messages. We may remove any gift that does.</p>
            <p>The service is offered as it is, and we can&apos;t promise it will always be available.</p>
            <p>Report a gift or ask a question at <a className="font-semibold text-accent underline decoration-dashed underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
