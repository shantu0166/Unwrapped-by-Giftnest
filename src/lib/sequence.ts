"use client";
import { createContext, useContext } from "react";

export const SEQUENCE_STAGES = ["intro", "enter", "ready", "open", "reveal", "extras"] as const;
export type SequenceStage = (typeof SEQUENCE_STAGES)[number];

export const SEQUENCE_GAP_MS = 200;

export function isSequencePath(pathname: string | null | undefined) {
  return Boolean(pathname && /^\/(?:g|preview|create)\//.test(pathname));
}

export function isSequencePaused(stage: SequenceStage) {
  return stage === "open" || stage === "reveal";
}

export type SequenceContextValue = {
  active: boolean;
  stage: SequenceStage;
  skipEntry: boolean;
  isAtLeast: (stage: SequenceStage) => boolean;
  completeStage: (stage: SequenceStage) => void;
  beginOpen: () => boolean;
  skip: () => void;
};

export const SequenceContext = createContext<SequenceContextValue | null>(null);

export function useSequence() {
  return useContext(SequenceContext);
}
