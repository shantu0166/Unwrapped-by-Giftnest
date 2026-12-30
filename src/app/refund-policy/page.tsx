import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui/Card";
import { absoluteUrl, contactEmail } from "@/config/site";

const title = "Refund & Cancellation";
const description = "GiftNest refund and cancellation policy for digital gifts and paid plans.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/refund-policy") },
  openGraph: { title, description, url: absoluteUrl("/refund-policy") },
};

export default function RefundPolicy() {
  return (
    <main>
      <Section className="!max-w-2xl !py-12">
        <Reveal>
          <span className="stamp">the fine print</span>
          <h1 className="shimmer mb-6 mt-5 text-5xl sm:text-6xl">Refund &amp; Cancellation</h1>
          <div className="space-y-4 leading-relaxed text-muted">
            <p>GiftNest sells digital gifts that are delivered as a link. The Free plan costs nothing, and paid plans — Plus and Premium — are charged once per gift.</p>
            <p>You can cancel a paid order for a full refund any time before the gift becomes active. Once a paid gift has been paid for and its link is active, it can no longer be cancelled or refunded, because the digital gift has been delivered.</p>
            <p>If you were charged twice, were charged for a gift that never became active, or believe a payment was made in error, email us within 7 days of the payment and we will review it and refund any amount that was taken in error.</p>
            <p>Approved refunds are sent back to the original payment method, usually within 5–10 business days depending on your bank.</p>
            <p>For any refund or cancellation request, email <a className="font-semibold text-accent underline decoration-dashed underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a> with your gift link or payment reference.</p>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
