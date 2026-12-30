import Reveal from "@/components/Reveal";
import { Section } from "@/components/ui/Card";
import { contactEmail } from "@/config/site";

export const metadata = { title: "Privacy" };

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
            <p>Gifts stop opening after 90 days. Our database is hosted by Supabase and our website by Vercel, which may log technical details such as your IP address.</p>
            <p>To have a gift deleted, email <a className="font-semibold text-accent underline decoration-dashed underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a> with its link.</p>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
