import type { Metadata } from "next";
import WrappedExperience from "@/components/WrappedExperience";
import WrappedTeaser from "@/components/WrappedTeaser";
import { absoluteUrl } from "@/config/site";
import { nextWrappedOpening, previewAllowed, wrappedOpen, wrappedYearFor } from "@/lib/wrapped";

const title = "GiftNest Wrapped";
const description = "Your year of gifting, wrapped up: gifts made, opened, shared and the moments that mattered.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/wrapped") },
  openGraph: { title, description, url: absoluteUrl("/wrapped") },
};

export default async function WrappedPage({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  const sp = await searchParams;
  const preview = typeof sp.preview === "string" ? sp.preview : "";
  const previewed = previewAllowed(preview);
  const now = new Date();
  if (wrappedOpen(now) || previewed) {
    return <WrappedExperience year={wrappedYearFor(now)} preview={previewed ? preview : ""} />;
  }
  return <WrappedTeaser openAt={nextWrappedOpening(now).getTime()} year={wrappedYearFor(now)} />;
}
