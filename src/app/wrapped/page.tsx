import WrappedExperience from "@/components/WrappedExperience";
import WrappedTeaser from "@/components/WrappedTeaser";
import { nextWrappedOpening, previewAllowed, wrappedOpen, wrappedYearFor } from "@/lib/wrapped";

export const metadata = { title: "GiftNest Wrapped" };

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
