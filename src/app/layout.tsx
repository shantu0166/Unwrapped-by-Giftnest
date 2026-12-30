import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import BrandLink from "@/components/BrandLink";
import MotionProvider from "@/components/MotionProvider";
import SequenceProvider from "@/components/SequenceProvider";
import SiteEffects from "@/components/SiteEffects";
import SoundToggle from "@/components/SoundToggle";
import ThemeScope from "@/components/ThemeScope";
import BackgroundFX from "@/components/motion/BackgroundFX";
import Preloader from "@/components/motion/Preloader";
import RibbonScroll from "@/components/motion/RibbonScroll";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { absoluteUrl, site, siteUrl } from "@/config/site";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: absoluteUrl("/"),
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  verification: { google: "0hS96oUuIWTIVZAezhBmSwqaKVt8RHrZvxdHaB-izkw" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#F6EFE4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <MotionProvider>
          <SequenceProvider>
            <BackgroundFX />
            <SmoothScroll />
            <Preloader />
            <SiteEffects />
            <SoundToggle />
            <RibbonScroll />
            <ThemeScope occasion="newyear" className="relative flex min-h-dvh flex-col overflow-x-clip">
              <nav className="sticky top-0 z-50 border-b border-fg/10 bg-bg/85 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
                  <BrandLink className="group flex items-baseline gap-2">
                    <span className="shimmer font-display text-[1.7rem] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-accent">GiftNest</span>
                    <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:inline">Unwrapped with love</span>
                  </BrandLink>
                  <div className="flex items-center gap-4 text-sm font-medium sm:gap-6">
                    <Link href="/occasions" className="transition-colors hover:text-accent">Occasions</Link>
                    <Link href="/pricing" className="transition-colors hover:text-accent">Pricing</Link>
                    <Link href="/occasions/newyear" className="hidden rounded-[0.7rem] border-2 border-fg bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-onaccent shadow-[2px_3px_0_rgb(27_26_23_/_0.9)] transition-transform hover:-translate-y-0.5 sm:inline-block">
                      Make a gift
                    </Link>
                  </div>
                </div>
              </nav>
              <div className="flex-1">{children}</div>
              <footer className="mt-8 border-t border-fg/10">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl font-semibold text-fg">GiftNest</span>
                    <span className="stamp stamp-ink stamp-flat">Unwrapped with love</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <Link href="/privacy" className="transition-colors hover:text-accent">Privacy</Link>
                    <Link href="/terms" className="transition-colors hover:text-accent">Terms</Link>
                    <Link href="/refund-policy" className="transition-colors hover:text-accent">Refund &amp; Cancellation</Link>
                    <Link href="/occasions" className="transition-colors hover:text-accent">Occasions</Link>
                    <Link href="/wrapped" className="transition-colors hover:text-accent">Wrapped</Link>
                  </div>
                </div>
              </footer>
            </ThemeScope>
          </SequenceProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
