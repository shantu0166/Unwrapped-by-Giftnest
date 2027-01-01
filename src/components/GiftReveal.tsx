"use client";
import { m, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { DEFAULT_OCCASION, wishLine } from "@/config/occasions";
import type { Template } from "@/config/templates";
import type { Occasion } from "@/config/themes";
import type { TimelineItem } from "@/lib/extras-types";
import { useSequence } from "@/lib/sequence";
import type { SoundName } from "@/lib/sound";
import { trackClient } from "@/lib/visitor";
import Fortune from "./Fortune";
import GiftReactions from "./GiftReactions";
import RatingCard from "./RatingCard";
import GiftBox from "./motion/GiftBox";
import ScratchMessage from "./ScratchMessage";
import ShareCard from "./ShareCard";
import TemplateArt from "./TemplateArt";
import Tilt from "./Tilt";
import Timeline from "./Timeline";
import { ButtonLink } from "./ui/Button";

export default function GiftReveal({
  art,
  seed,
  branded,
  slug,
  occasion = DEFAULT_OCCASION,
  moodSound,
  timeline = [],
  lookingForward = "",
}: {
  art: Template;
  seed: string;
  branded: boolean;
  slug: string;
  occasion?: Occasion;
  moodSound?: SoundName;
  timeline?: TimelineItem[];
  lookingForward?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const wish = lookingForward.trim();
  const wishCopy = wishLine(occasion);
  const sequence = useSequence();
  const showExtras = !sequence?.active || sequence.isAtLeast("extras");
  return (
    <>
      <p className="mt-3 text-muted">{open ? "Scratch the message, flip a fortune, then send a little something back." : "Tap the box to untie the ribbon."}</p>
      <GiftBox
        occasion={occasion}
        moodSound={moodSound}
        onOpen={() => {
          setOpen(true);
          void trackClient("opened", { giftId: slug, occasion, meta: { mood: occasion }, onceKey: `giftnest:opened:${slug}` });
        }}
      >
        <div className="mx-auto w-full max-w-sm break-words">
          <div className="tilt-l">
            <Tilt>
              <TemplateArt t={art} />
            </Tilt>
          </div>
          <RatingCard />
          <ScratchMessage text={art.message} seed={seed} />
          {wish && (
            <m.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="mx-auto mt-3 max-w-xs px-2 font-display text-base italic leading-relaxed text-muted"
            >
              {wishCopy.before}<span className="text-accent">{wish}</span>{wishCopy.after}
            </m.p>
          )}
          <Timeline items={timeline} />
          <Fortune seed={seed} />
          {showExtras && <GiftReactions slug={slug} />}
          <ShareCard slug={slug} art={art} branded={branded} />
          <ButtonLink href="/occasions" className="mt-8">Send one back</ButtonLink>
          {branded && (
            <p className="mx-auto mt-4 inline-flex items-center rounded-md border border-dashed border-fg/25 bg-surface/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Made with GiftNest
            </p>
          )}
        </div>
      </GiftBox>
    </>
  );
}
