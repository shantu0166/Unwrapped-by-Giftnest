"use client";
import { useRef, useState } from "react";
import type { Template } from "@/config/templates";
import { trackClient } from "@/lib/visitor";

async function imageUrl(node: HTMLElement) {
  const { toPng } = await import("html-to-image");
  const pixelRatio = 1080 / Math.max(1, node.offsetWidth);
  return toPng(node, { pixelRatio, backgroundColor: "#F6EFE4", cacheBust: true, skipFonts: true });
}

export default function ShareCard({ slug, art, branded }: { slug: string; art: Template; branded: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function save() {
    if (busy || !ref.current) return;
    setBusy(true);
    setMsg("");
    try {
      const url = await imageUrl(ref.current);
      const a = document.createElement("a");
      a.href = url;
      a.download = `giftnest-${slug}.png`;
      a.click();
      setMsg("Image saved. Share it on WhatsApp or Instagram.");
      void trackClient("shared", { giftId: slug, meta: { channel: "story_image" } });
    } catch {
      setMsg("Couldn't create the image. Try a screenshot instead.");
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    if (busy || !ref.current) return;
    setBusy(true);
    setMsg("");
    try {
      const url = await imageUrl(ref.current);
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], `giftnest-${slug}.png`, { type: "image/png" });
      const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({ files: [file], title: "A gift for you", text: "I wrapped you a little something on GiftNest." });
        setMsg("Shared!");
      } else {
        const a = document.createElement("a");
        a.href = url;
        a.download = `giftnest-${slug}.png`;
        a.click();
        setMsg("Image saved. Share it on WhatsApp or Instagram.");
      }
      void trackClient("shared", { giftId: slug, meta: { channel: "story_image" } });
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsg("Couldn't share right now. Try saving the image.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto mt-8 w-full max-w-[17rem] text-left">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-muted">share the card</p>
      <div
        ref={ref}
        className="relative mt-3 flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-[1.3rem] p-5"
        style={{ background: art.bg, color: art.fg, fontFamily: "Georgia, serif" }}
      >
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full border-[18px]" style={{ borderColor: `${art.accent}44` }} />
        <span aria-hidden className="pointer-events-none absolute -bottom-12 -left-12 size-44 rounded-full opacity-40" style={{ background: `${art.accent}33` }} />
        <div className="relative flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "sans-serif" }}>
          <span>GiftNest</span>
          <span style={{ color: art.accent }}>unwrapped with love</span>
        </div>
        <div className="relative">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-70" style={{ fontFamily: "sans-serif" }}>a little something for you</p>
          <p className="mt-3 text-3xl font-semibold leading-[1.02]">{art.greeting}</p>
          <p className="mt-4 text-base leading-relaxed opacity-90">{art.message}</p>
        </div>
        <div className="relative flex items-end justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ fontFamily: "sans-serif" }}>
          <span className="rounded-md border border-current/30 px-2 py-1">open your gift at /g/{slug.slice(0, 6)}…</span>
          {branded && <span className="opacity-70">Made with GiftNest</span>}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={share}
          className="inline-flex min-h-11 items-center justify-center rounded-[0.8rem] border-2 border-fg bg-accent px-3 text-xs font-bold uppercase tracking-[0.1em] text-onaccent shadow-[2px_3px_0_rgb(27_26_23_/_0.85)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {busy ? "Working" : "Share image"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={save}
          className="inline-flex min-h-11 items-center justify-center rounded-[0.8rem] border-2 border-fg/20 bg-surface px-3 text-xs font-bold uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
        >
          Save image
        </button>
      </div>
      {msg && <p role="status" className="mt-2 text-center text-xs text-muted">{msg}</p>}
    </div>
  );
}
