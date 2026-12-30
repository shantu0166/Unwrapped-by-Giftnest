import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WrappedExperience from "@/components/WrappedExperience";
import WrappedTeaser from "@/components/WrappedTeaser";
import { nextWrappedOpening, previewAllowed, wrappedYearFor, wrappedYearOpen } from "@/lib/wrapped";
import { absoluteUrl } from "@/config/site";
import { istInstant } from "@/lib/time";

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const { year } = await params;
  const title = `GiftNest Wrapped ${year}`;
  const description = `A look back at the gifts, moments and reactions from ${year} on GiftNest.`;
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/wrapped/${year}`) },
    openGraph: { title, description, url: absoluteUrl(`/wrapped/${year}`) },
  };
}

export default async function WrappedYearPage({
  params,
  searchParams,
}: {
  params: Promise<{ year: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { year } = await params;
  const y = Number(year);
  if (!Number.isInteger(y) || y < 2024 || y > 2100) notFound();
  const sp = await searchParams;
  const preview = typeof sp.preview === "string" ? sp.preview : "";
  const previewed = previewAllowed(preview);
  const now = new Date();
  const open = wrappedYearOpen(y, now);

  if (open || previewed) return <WrappedExperience year={y} preview={previewed ? preview : ""} />;

  const end = istInstant(y + 1, 1, 8, 0, 0, 0).getTime();
  const closed = now.getTime() >= end;
  const openAt = closed ? nextWrappedOpening(now).getTime() : istInstant(y, 12, 26, 0, 0, 0).getTime();
  return <WrappedTeaser openAt={openAt} year={closed ? wrappedYearFor(now) : y} closedYear={closed ? y : undefined} />;
}
