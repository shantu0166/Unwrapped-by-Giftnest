"use client";
import { useState } from "react";
import type { Template } from "@/config/templates";
import { chime } from "./chime";
import Fortune from "./Fortune";
import GiftBox from "./motion/GiftBox";
import TemplateArt from "./TemplateArt";
import Tilt from "./Tilt";
import { ButtonLink } from "./ui/Button";

export default function GiftReveal({ art, seed, branded }: { art: Template; seed: string; branded: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="mt-3 text-muted">{open ? "Scratch the strip for your fortune, then send one back." : "Tap the box to untie the ribbon. Turn your sound on."}</p>
      <GiftBox occasion="newyear" onOpen={() => { setOpen(true); chime(); }}>
        <div className="mx-auto w-72 max-w-full break-words">
          <div className="tilt-l">
            <Tilt><TemplateArt t={art} /></Tilt>
          </div>
          <Fortune seed={seed} />
          <ButtonLink href="/occasions/newyear" className="mt-8">Send one back</ButtonLink>
          {branded && <p className="mt-4 text-sm text-muted">Wrapped with Unwrap</p>}
        </div>
      </GiftBox>
    </>
  );
}
