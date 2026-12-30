"use client";
import dynamic from "next/dynamic";

const FluidCursor = dynamic(() => import("./motion/FluidCursor"), { ssr: false });
const SparkleTrail = dynamic(() => import("./SparkleTrail"), { ssr: false });
const GooeyTransition = dynamic(() => import("./motion/GooeyTransition"), { ssr: false });
const ScrollFX = dynamic(() => import("./motion/ScrollFX"), { ssr: false });

export default function SiteEffects() {
  return (
    <>
      <GooeyTransition />
      <FluidCursor />
      <SparkleTrail />
      <ScrollFX />
    </>
  );
}
