"use client";
import dynamic from "next/dynamic";

const GiftCursor = dynamic(() => import("./GiftCursor"), { ssr: false });
const SparkleTrail = dynamic(() => import("./SparkleTrail"), { ssr: false });
const AmbientParticles = dynamic(() => import("./AmbientParticles"), { ssr: false });
const EasterEggs = dynamic(() => import("./EasterEggs"), { ssr: false });
const GooeyTransition = dynamic(() => import("./motion/GooeyTransition"), { ssr: false });
const ScrollFX = dynamic(() => import("./motion/ScrollFX"), { ssr: false });

export default function SiteEffects() {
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
