"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSequence } from "@/lib/sequence";

const GiftCursor = dynamic(() => import("./GiftCursor"), { ssr: false });
const SparkleTrail = dynamic(() => import("./SparkleTrail"), { ssr: false });
const AmbientParticles = dynamic(() => import("./AmbientParticles"), { ssr: false });
const EasterEggs = dynamic(() => import("./EasterEggs"), { ssr: false });
const GooeyTransition = dynamic(() => import("./motion/GooeyTransition"), { ssr: false });
const ScrollFX = dynamic(() => import("./motion/ScrollFX"), { ssr: false });

export default function SiteEffects() {
  const sequence = useSequence();
  const sequenceActive = Boolean(sequence?.active);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sequenceActive) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem("unwrap:seen"));
    } catch {
      seen = false;
    }
    if (reduced || seen) {
      setReady(true);
      return;
    }
    let timer = 0;
    const start = () => {
      window.clearTimeout(timer);
      setReady(true);
    };
    window.addEventListener("giftnest:preloader-done", start, { once: true });
    timer = window.setTimeout(start, 3200);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("giftnest:preloader-done", start);
    };
  }, [sequenceActive]);

  if (sequenceActive && sequence) {
    if (!sequence.isAtLeast("ready")) return null;
    const paused = sequence.stage === "open" || sequence.stage === "reveal";
    return (
      <>
        <GooeyTransition />
        <GiftCursor paused={paused} />
        <SparkleTrail paused={paused} />
        <AmbientParticles paused={paused} />
        <EasterEggs />
        <ScrollFX />
      </>
    );
  }

  if (!ready) return null;

  return (
    <>
      <GooeyTransition />
      <GiftCursor />
      <SparkleTrail />
      <AmbientParticles />
      <EasterEggs />
      <ScrollFX />
    </>
  );
}
