"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MOOD_LABELS, type MoodId } from "@/lib/extras-types";
import { trackClient, clearVisitorId, getVisitorId } from "@/lib/visitor";
import type { WrappedStats } from "@/lib/wrapped-types";
import { ButtonLink } from "./ui/Button";
import { Section } from "./ui/Card";

const ACCENTS = ["#FF4B3E", "#FFB627", "#4E8C70", "#C4563E", "#E0695A", "#D9942B"];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Bar = { label: string; value: number };
type Slide = {
  eyebrow: string;
  title: string;
  body: string;
  big: string;
  bigLabel: string;
  accent: string;
  bars?: Bar[];
  footer?: string;
};

function occasionLabel(id: string) {
  return (MOOD_LABELS as Record<string, string>)[id] ?? id;
}

function buildSlides(s: WrappedStats): Slide[] {
  const topLabel = s.topOccasion ? occasionLabel(s.topOccasion) : "every occasion";
  const planLabel = Object.entries(s.plans).sort((a, b) => b[1] - a[1])[0]?.[0];
  const reactionBars: Bar[] = [
    { label: "Love", value: s.reactionBreakdown.heart },
    { label: "Clap", value: s.reactionBreakdown.clap },
    { label: "Laugh", value: s.reactionBreakdown.laugh },
  ];
  const occasionBars: Bar[] = s.occasions.slice(0, 4).map((o) => ({ label: occasionLabel(o.occasion), value: o.count }));
  return [
    {
      eyebrow: "GiftNest Wrapped",
      title: `Your ${s.year}, unwrapped.`,
      body: s.created
        ? `A little look back at the gifts, notes and reactions that made ${s.year}.`
        : `There is still time to wrap something lovely before ${s.year} ends.`,
      big: String(s.year),
      bigLabel: "a year in gifting",
      accent: ACCENTS[0],
    },
    {
      eyebrow: "gifts wrapped",
      title: s.created ? `You wrapped ${s.created} ${s.created === 1 ? "gift" : "gifts"}.` : "Your wrapping paper is ready.",
      body: s.created
        ? `Every one started as a small idea and turned into a surprise.${planLabel ? ` Favourite plan: ${planLabel}.` : ""}`
        : "Make someone's day — it only takes a minute.",
      big: String(s.created),
      bigLabel: "gifts created",
      accent: ACCENTS[1],
    },
    {
      eyebrow: "unwrapped",
      title: s.opened ? `They were opened ${s.opened} ${s.opened === 1 ? "time" : "times"}.` : "The ribbon is still tied.",
      body: s.opened
        ? "Each open is a little jolt of joy on the other side of the screen."
        : "Share your gift link and the first open will land here.",
      big: String(s.opened),
      bigLabel: "opens",
      accent: ACCENTS[2],
    },
    {
      eyebrow: "reactions",
      title: s.reactions ? `They sent back ${s.reactions} ${s.reactions === 1 ? "reaction" : "reactions"}.` : "Reactions are waiting.",
      body: s.reactions ? "Hearts, claps and laughs, saved to the sender's page." : "When someone opens your gift, their reactions show up here.",
      big: String(s.reactions),
      bigLabel: "reactions",
      accent: ACCENTS[3],
      bars: reactionBars,
    },
    {
      eyebrow: "shared",
      title: s.shared ? `You shared the love ${s.shared} ${s.shared === 1 ? "time" : "times"}.` : "Ready to pass it on?",
      body: s.shared ? "Links and story cards sent to WhatsApp and Instagram." : "Share a gift link or save a story image to spread the joy.",
      big: String(s.shared),
      bigLabel: "shares",
      accent: ACCENTS[4],
    },
    {
      eyebrow: "favourite occasion",
      title: s.topOccasion ? `Most of your love went to ${topLabel}.` : "Every occasion is a good one.",
      body: s.topOccasion ? `Your gift pages floated in the ${topLabel} palette.` : "Every occasion counts — birthdays, thank-yous, love and everything between.",
      big: s.topOccasion ? topLabel : String(s.year),
      bigLabel: s.topOccasion ? "top occasion" : "your year",
      accent: ACCENTS[5],
      bars: occasionBars,
    },
    {
      eyebrow: "see you soon",
      title: `Here's to more unwrapping in ${s.year + 1}.`,
      body: "A little gift goes a long way. Someone out there is already worth wrapping for.",
      big: String(s.year + 1),
      bigLabel: "next chapter",
      accent: ACCENTS[0],
      footer: "GiftNest · Unwrapped with love",
    },
  ];
}

async function renderStory(node: HTMLElement) {
  const { toPng } = await import("html-to-image");
  const width = Math.max(1, node.offsetWidth);
  const pixelRatio = 1080 / width;
  return toPng(node, {
    pixelRatio,
    canvasWidth: width,
    canvasHeight: 1920 / pixelRatio,
    backgroundColor: "#F6EFE4",
    cacheBust: true,
    skipFonts: true,
  });
}

export default function WrappedExperience({ year, preview = "" }: { year: number; preview?: string }) {
  const reduce = useReducedMotion();
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const userId = getVisitorId();
    const qs = new URLSearchParams({ year: String(year), userId });
    if (preview) qs.set("preview", preview);
    fetch(`/api/wrapped?${qs.toString()}`)
      .then(async (res) => {
        const data: unknown = await res.json();
        if (!res.ok) throw new Error((data as { error?: string }).error || "Wrapped isn't available right now.");
        return data as WrappedStats;
      })
      .then((data) => {
        if (!cancelled) {
          setStats(data);
          setLoading(false);
        }
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [year, preview]);

  const slides = useMemo(() => (stats ? buildSlides(stats) : []), [stats]);
  const safeIndex = Math.min(index, Math.max(0, slides.length - 1));
  const slide = slides[safeIndex];

  const go = useCallback(
    (dir: number) => {
      setIndex((i) => Math.max(0, Math.min(slides.length - 1, i + dir)));
      setMsg("");
    },
    [slides.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  async function makeImage() {
    if (!cardRef.current) return null;
    return renderStory(cardRef.current);
  }

  async function save() {
    if (busy || !cardRef.current) return;
    setBusy(true);
    setMsg("");
    try {
      const url = await makeImage();
      if (!url) return;
      const a = document.createElement("a");
      a.href = url;
      a.download = `giftnest-wrapped-${year}.png`;
      a.click();
      setMsg("Story image saved at 1080 x 1920.");
      void trackClient("shared", { occasion: "birthday", meta: { channel: "wrapped_story", year } });
    } catch {
      setMsg("Couldn't create the story image. Try a screenshot instead.");
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    if (busy || !cardRef.current) return;
    setBusy(true);
    setMsg("");
    try {
      const url = await makeImage();
      if (!url) return;
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], `giftnest-wrapped-${year}.png`, { type: "image/png" });
      const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({ files: [file], title: `GiftNest Wrapped ${year}`, text: `My ${year} in gifting, wrapped by GiftNest.` });
        setMsg("Shared!");
      } else {
        const a = document.createElement("a");
        a.href = url;
        a.download = `giftnest-wrapped-${year}.png`;
        a.click();
        setMsg("Story image saved — share it on WhatsApp or Instagram.");
      }
      void trackClient("shared", { occasion: "birthday", meta: { channel: "wrapped_story", year } });
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsg("Couldn't share right now. Try saving the image.");
    } finally {
      setBusy(false);
    }
  }

  async function removeData() {
    if (busy) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const userId = getVisitorId();
      const res = await fetch("/api/wrapped/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (!res.ok) throw new Error("failed");
      if (stats) {
        setStats({
          year: stats.year,
          totalEvents: 0,
          created: 0,
          opened: 0,
          shared: 0,
          reactions: 0,
          reactionBreakdown: { heart: 0, clap: 0, laugh: 0 },
          planPurchased: 0,
          topOccasion: null,
          occasions: [],
          plans: {},
          preview: false,
        });
      }
      clearVisitorId();
      setDeleted(true);
      setConfirmDelete(false);
      setIndex(0);
      setMsg("Your Wrapped activity history was deleted from this browser and our database.");
    } catch {
      setMsg("Couldn't delete your data right now. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <main className="relative overflow-x-clip">
        <Section className="!max-w-2xl !py-16 text-center">
          <span className="stamp">giftnest wrapped</span>
          <h1 className="mt-5 text-5xl sm:text-6xl">Unwrapping your year…</h1>
          <p className="mt-3 text-muted">A few paper ribbons to untie.</p>
        </Section>
      </main>
    );
  }

  if (error || !stats || !slide) {
    return (
      <main className="relative overflow-x-clip">
        <Section className="!max-w-2xl !py-16 text-center">
          <span className="stamp">giftnest wrapped</span>
          <h1 className="mt-5 text-5xl sm:text-6xl">Not ready yet.</h1>
          <p className="mx-auto mt-3 max-w-sm text-muted">{error || "Wrapped isn't available right now."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/wrapped">Try again</ButtonLink>
            <ButtonLink variant="outline" href="/">Back home</ButtonLink>
          </div>
        </Section>
      </main>
    );
  }

  const maxBar = Math.max(1, ...(slide.bars?.map((b) => b.value) ?? [1]));

  return (
    <main className="relative overflow-x-clip">
      <span aria-hidden className="pointer-events-none absolute right-[-6rem] top-24 -z-10 size-72 rounded-full border-[22px] border-accent2/40" />
      <span aria-hidden className="pointer-events-none absolute left-[-5rem] top-72 -z-10 size-56 rounded-full bg-soft/50 blur-sm" />
      <Section className="!max-w-2xl !py-10 text-center md:!py-14">
        <span className="stamp">giftnest wrapped {stats.year}</span>
        <h1 className="mt-5 text-5xl leading-[0.95] sm:text-6xl">
          <span className="shimmer">Your year, unwrapped.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {stats.preview ? "Preview mode — sample numbers are shown until your activity fills in." : "A little look back at the gifts, notes and reactions that made your year."}
        </p>

        <div className="relative mx-auto mt-8 w-full max-w-[20rem]">
          <span aria-hidden className="tape -top-3 left-6 -rotate-6" />
          <span aria-hidden className="tape tape-soft -top-3 right-6 rotate-6" />
          <div
            ref={cardRef}
            className="relative mx-auto flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-[1.6rem] border border-fg/10 p-6 text-left shadow-paper"
            style={{ background: `linear-gradient(165deg, rgb(251 247 239) 0%, ${slide.accent}1f 62%, ${slide.accent}38 100%)` }}
          >
            <span aria-hidden className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full border-[20px]" style={{ borderColor: `${slide.accent}33` }} />
            <span aria-hidden className="pointer-events-none absolute -bottom-14 -left-14 size-48 rounded-full opacity-25" style={{ background: slide.accent }} />
            <div className="relative flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              <span>GiftNest</span>
              <span>{slide.eyebrow}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={safeIndex + slide.title}
                initial={reduce ? false : { opacity: 0, y: 18, rotate: 0.6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -14, rotate: -0.6 }}
                transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
                className="relative"
              >
                <p className="font-display text-[3.1rem] font-semibold leading-none tracking-[-0.05em]" style={{ color: slide.accent }}>
                  {slide.big}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">{slide.bigLabel}</p>
                <h2 className="mt-4 font-display text-3xl leading-[1.02]">{slide.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{slide.body}</p>
                {slide.bars && slide.bars.length > 0 && (
                  <div className="mt-4 grid gap-2">
                    {slide.bars.map((b) => (
                      <div key={b.label}>
                        <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                          <span>{b.label}</span>
                          <span>{b.value}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-fg/10">
                          <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.round((b.value / maxBar) * 100)}%`, background: slide.accent }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </m.div>
            </AnimatePresence>
            <div className="relative flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              <span>{slide.footer ?? "Unwrapped with love"}</span>
              <span>
                {safeIndex + 1} / {slides.length}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={safeIndex === 0}
            onClick={() => go(-1)}
            className="grid size-11 place-items-center rounded-full border-2 border-fg/20 bg-surface text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-35"
          >
            ←
          </button>
          <div className="flex items-center gap-0.5">
            {slides.map((_, n) => (
              <button
                key={n}
                type="button"
                aria-label={`Go to slide ${n + 1}`}
                aria-current={n === safeIndex}
                onClick={() => {
                  setIndex(n);
                  setMsg("");
                }}
                className="grid h-11 min-w-6 place-items-center"
              >
                <span className={`block h-1.5 rounded-full transition-all ${n === safeIndex ? "w-5 bg-accent" : "w-1.5 bg-fg/20 hover:bg-fg/40"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            disabled={safeIndex === slides.length - 1}
            onClick={() => go(1)}
            className="grid size-11 place-items-center rounded-full border-2 border-fg/20 bg-surface text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-35"
          >
            →
          </button>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={save}
            className="inline-flex min-h-11 items-center justify-center rounded-[0.8rem] border-2 border-fg bg-accent px-4 text-xs font-bold uppercase tracking-[0.1em] text-onaccent shadow-[2px_3px_0_rgb(27_26_23_/_0.85)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? "Working" : "Save story image"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={share}
            className="inline-flex min-h-11 items-center justify-center rounded-[0.8rem] border-2 border-fg/20 bg-surface px-4 text-xs font-bold uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
          >
            Share
          </button>
          <ButtonLink variant="outline" href="/occasions">Wrap a gift</ButtonLink>
        </div>
        {msg && (
          <p role="status" className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-muted">
            {msg}
          </p>
        )}
        <p className="mt-2 text-[11px] text-muted">The story image exports at 1080 × 1920 for WhatsApp Status and Instagram Stories.</p>

        <div className="paper-inner mx-auto mt-10 max-w-md rounded-[1rem] p-5 text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">your data</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Wrapped is built from a random visitor ID saved in this browser. Delete that activity history whenever you like — your gifts stay untouched.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={removeData}
            className={`mt-3 inline-flex min-h-11 items-center justify-center rounded-[0.7rem] border-2 px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60 ${
              confirmDelete ? "border-accent bg-accent text-onaccent" : "border-fg/20 bg-surface text-fg hover:border-accent hover:text-accent"
            }`}
          >
            {confirmDelete ? "Tap again to delete" : deleted ? "Delete again" : "Delete my data"}
          </button>
          {confirmDelete && (
            <button type="button" onClick={() => setConfirmDelete(false)} className="ml-2 inline-flex min-h-11 items-center text-xs text-muted underline decoration-dashed underline-offset-4">
              Cancel
            </button>
          )}
        </div>
      </Section>
    </main>
  );
}
