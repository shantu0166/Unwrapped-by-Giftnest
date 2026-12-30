import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui/Card";
import { absoluteUrl, contactEmail } from "@/config/site";

const title = "Privacy";
const description = "How GiftNest handles gift details, visitor IDs, Wrapped activity and deletion requests.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/privacy") },
  openGraph: { title, description, url: absoluteUrl("/privacy") },
};

export default function Privacy() {
  return (
    <main>
      <Section className="!max-w-2xl !py-12">
        <Reveal>
          <span className="stamp">the fine print</span>
          <h1 className="shimmer mb-6 mt-5 text-5xl sm:text-6xl">Privacy</h1>
          <div className="space-y-4 leading-relaxed text-muted">
            <p>GiftNest saves the names and message you type, the design you choose and the time you made the gift, so the link can open it.</p>
            <p>Anyone who has a gift&apos;s link can open it, so share it only with the person it&apos;s for. Don&apos;t include passwords, ID numbers or other private details.</p>
            <p>
              Free gift links stay open for 7 days. When paid plans launch, Plus links will stay open for 90 days and Premium links for 1 year. After that the link shows an expired note and the gift stops opening.
            </p>
            <p>
              Our database is hosted by Supabase and our website by Vercel, which may log technical details such as your IP address. We use Vercel Analytics to understand aggregate page traffic; it does not identify you personally.
            </p>
            <p>
              For GiftNest Wrapped, we keep a random visitor ID in your browser and save anonymous activity events (gift created, opened, shared, reactions and plan purchased) with the date, occasion and gift ID. We use them only to build your Wrapped recap and never sell them.
            </p>
            <p>
              If you join a waitlist, we save the email address you enter so we can tell you when that plan opens. We do not sell it or send unrelated marketing, and you can ask us to delete it at any time.
            </p>
            <p>
              You can erase your Wrapped activity whenever you like using &ldquo;Delete my data&rdquo; on the{" "}
              <Link href="/wrapped" className="font-semibold text-accent underline decoration-dashed underline-offset-4">Wrapped page</Link>. Your gifts are not affected.
            </p>
            <p>To have a gift or a waitlist email deleted, email <a className="font-semibold text-accent underline decoration-dashed underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a> with its link or the email you used.</p>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
