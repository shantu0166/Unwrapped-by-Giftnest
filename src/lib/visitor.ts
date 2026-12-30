"use client";
import type { EventType } from "./events-types";

const KEY = "giftnest:uid";

function freshId() {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  return `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

export function getVisitorId() {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(KEY);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing;
    const id = freshId();
    window.localStorage.setItem(KEY, id);
    return id;
  } catch {
    return freshId();
  }
}

export function clearVisitorId() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable */
  }
}

export type ClientTrackOptions = {
  giftId?: string | null;
  occasion?: string | null;
  meta?: Record<string, unknown>;
  onceKey?: string;
};

export async function trackClient(eventType: EventType, opts: ClientTrackOptions = {}) {
  if (typeof window === "undefined") return;
  try {
    if (opts.onceKey) {
      if (window.sessionStorage.getItem(opts.onceKey)) return;
      window.sessionStorage.setItem(opts.onceKey, "1");
    }
    const userId = getVisitorId();
    if (!userId) return;
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, eventType, giftId: opts.giftId ?? null, occasion: opts.occasion ?? null, meta: opts.meta ?? {} }),
      keepalive: true,
    });
  } catch {
    /* analytics must never interrupt the experience */
  }
}
