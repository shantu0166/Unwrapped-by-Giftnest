"use client";
import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  isSequencePath,
  isSequencePaused,
  SEQUENCE_GAP_MS,
  SEQUENCE_STAGES,
  SequenceContext,
  type SequenceContextValue,
  type SequenceStage,
} from "@/lib/sequence";

const NEXT_STAGE: Partial<Record<SequenceStage, SequenceStage>> = {
  intro: "enter",
  enter: "ready",
  open: "reveal",
  reveal: "extras",
};

export default function SequenceProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const active = isSequencePath(pathname);
  const reduce = useReducedMotion() === true;
  const [stage, setStage] = useState<SequenceStage>(() => (active ? "intro" : "extras"));
  const [skipEntry, setSkipEntry] = useState(false);
  const stageRef = useRef<SequenceStage>(stage);
  const advanceTimer = useRef<number | null>(null);
  const advancingRef = useRef<SequenceStage | null>(null);

  const clearAdvance = useCallback(() => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    advancingRef.current = null;
  }, []);

  useEffect(() => clearAdvance, [clearAdvance]);

  const moveTo = useCallback((next: SequenceStage) => {
    stageRef.current = next;
    setStage(next);
  }, []);

  const completeStage = useCallback(
    (reported: SequenceStage) => {
      if (stageRef.current !== reported || advancingRef.current === reported) return;
      const next = NEXT_STAGE[reported];
      if (!next) return;
      advancingRef.current = reported;
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        advancingRef.current = null;
        if (stageRef.current === reported) moveTo(next);
      }, SEQUENCE_GAP_MS);
    },
    [moveTo],
  );

  const beginOpen = useCallback(() => {
    if (stageRef.current !== "ready") return false;
    clearAdvance();
    moveTo("open");
    return true;
  }, [clearAdvance, moveTo]);

  const skip = useCallback(() => {
    if (!active) return;
    const current = stageRef.current;
    if (current !== "intro" && current !== "enter") return;
    clearAdvance();
    try {
      window.sessionStorage.setItem("unwrap:seen", "1");
    } catch {
      /* storage unavailable */
    }
    setSkipEntry(true);
    moveTo("ready");
    window.dispatchEvent(new Event("giftnest:skip-intro"));
  }, [active, clearAdvance, moveTo]);

  useEffect(() => {
    if (!active) {
      clearAdvance();
      setSkipEntry(false);
      if (stageRef.current !== "extras") moveTo("extras");
      return;
    }
    if (reduce) {
      clearAdvance();
      setSkipEntry(true);
      moveTo("extras");
      window.dispatchEvent(new Event("giftnest:skip-intro"));
      return;
    }
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem("unwrap:seen"));
    } catch {
      seen = false;
    }
    if (seen) {
      clearAdvance();
      setSkipEntry(true);
      if (stageRef.current !== "ready") moveTo("ready");
      return;
    }
    clearAdvance();
    setSkipEntry(false);
    if (stageRef.current !== "intro") moveTo("intro");
  }, [active, reduce, pathname, clearAdvance, moveTo]);

  useEffect(() => {
    if (!active || !NEXT_STAGE[stage]) return;
    const fallback = stage === "intro" ? 3200 : stage === "enter" ? 1800 : stage === "open" ? 2200 : 4200;
    const id = window.setTimeout(() => completeStage(stage), fallback);
    return () => window.clearTimeout(id);
  }, [active, stage, completeStage]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.sequenceActive = active ? "true" : "false";
    root.dataset.sequenceStage = stage;
    root.dataset.sequencePaused = isSequencePaused(stage) ? "true" : "false";
    return () => {
      delete root.dataset.sequenceActive;
      delete root.dataset.sequenceStage;
      delete root.dataset.sequencePaused;
    };
  }, [active, stage]);

  const isAtLeast = useCallback((target: SequenceStage) => SEQUENCE_STAGES.indexOf(stage) >= SEQUENCE_STAGES.indexOf(target), [stage]);

  const value = useMemo<SequenceContextValue>(
    () => ({ active, stage, skipEntry, isAtLeast, completeStage, beginOpen, skip }),
    [active, stage, skipEntry, isAtLeast, completeStage, beginOpen, skip],
  );

  const showSkip = active && (stage === "intro" || stage === "enter");

  return (
    <SequenceContext.Provider value={value}>
      {children}
      {showSkip && (
        <button
          type="button"
          onClick={skip}
          className="fixed bottom-5 right-5 z-[110] inline-flex min-h-11 items-center justify-center rounded-full border border-fg/25 bg-surface/95 px-4 text-xs font-bold uppercase tracking-[0.14em] text-muted shadow-paper backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          Skip
        </button>
      )}
    </SequenceContext.Provider>
  );
}
