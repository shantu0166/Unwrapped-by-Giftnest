import "server-only";
import { emptyReactionCounts, type Reaction } from "./extras-types";
import type { WrappedStats } from "./wrapped-types";
import { listUserEvents, type UserEvent } from "./track";
import { istInstant } from "./time";

export type { WrappedStats };

export function istYearMonthDay(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { year: get("year"), month: get("month"), day: get("day") };
}

// Wrapped for a calendar year opens Dec 26 00:00 IST and closes Jan 7 23:59:59 IST.
export function wrappedYearOpen(year: number, now: Date = new Date()) {
  if (!Number.isInteger(year) || year < 2024 || year > 2100) return false;
  const start = istInstant(year, 12, 26, 0, 0, 0).getTime();
  const end = istInstant(year + 1, 1, 8, 0, 0, 0).getTime();
  const t = now.getTime();
  return t >= start && t < end;
}

export function wrappedOpen(now: Date = new Date()) {
  const { year } = istYearMonthDay(now);
  return wrappedYearOpen(year, now) || wrappedYearOpen(year - 1, now);
}

// The year whose Wrapped is currently open (or coming up next).
export function wrappedYearFor(now: Date = new Date()) {
  const { year, month, day } = istYearMonthDay(now);
  if (month === 1 && day <= 7) return year - 1;
  return year;
}

export function nextWrappedOpening(now: Date = new Date()) {
  const { year } = istYearMonthDay(now);
  let target = istInstant(year, 12, 26, 0, 0, 0);
  if (target.getTime() <= now.getTime()) target = istInstant(year + 1, 12, 26, 0, 0, 0);
  return target;
}

export function previewAllowed(secret: string | null | undefined) {
  const expected = process.env.WRAPPED_PREVIEW_SECRET;
  if (!expected || !secret) return false;
  if (expected.length !== secret.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ secret.charCodeAt(i);
  return diff === 0;
}

export function yearWindow(year: number) {
  return {
    fromIso: istInstant(year, 1, 1, 0, 0, 0).toISOString(),
    toIso: istInstant(year + 1, 1, 1, 0, 0, 0).toISOString(),
  };
}

function summarize(year: number, events: UserEvent[], preview: boolean): WrappedStats {
  const stats: WrappedStats = {
    year,
    totalEvents: events.length,
    created: 0,
    opened: 0,
    shared: 0,
    reactions: 0,
    reactionBreakdown: emptyReactionCounts(),
    planPurchased: 0,
    topOccasion: null,
    occasions: [],
    plans: {},
    preview,
  };
  const occasionCounts = new Map<string, number>();
  for (const e of events) {
    if (e.event_type === "created") stats.created += 1;
    else if (e.event_type === "opened") stats.opened += 1;
    else if (e.event_type === "shared") stats.shared += 1;
    else if (e.event_type === "reaction") {
      stats.reactions += 1;
      const r = e.meta?.reaction;
      if (typeof r === "string" && (r === "heart" || r === "clap" || r === "laugh")) stats.reactionBreakdown[r as Reaction] += 1;
    } else if (e.event_type === "plan_purchased") stats.planPurchased += 1;
    if (e.occasion) occasionCounts.set(e.occasion, (occasionCounts.get(e.occasion) ?? 0) + 1);
    if (e.event_type === "created" && typeof e.meta?.plan === "string") {
      stats.plans[e.meta.plan] = (stats.plans[e.meta.plan] ?? 0) + 1;
    }
  }
  stats.occasions = [...occasionCounts.entries()].map(([occasion, count]) => ({ occasion, count })).sort((a, b) => b.count - a.count);
  stats.topOccasion = stats.occasions[0]?.occasion ?? null;
  return stats;
}

export function demoWrapped(year: number): WrappedStats {
  return {
    year,
    totalEvents: 29,
    created: 4,
    opened: 14,
    shared: 6,
    reactions: 5,
    reactionBreakdown: { heart: 3, clap: 1, laugh: 1 },
    planPurchased: 1,
    topOccasion: "birthday",
    occasions: [
      { occasion: "birthday", count: 9 },
      { occasion: "anniversary", count: 4 },
    ],
    plans: { free: 3, plus: 1 },
    preview: true,
  };
}

export async function getWrappedStats(userId: string, year: number, preview = false): Promise<WrappedStats> {
  const { fromIso, toIso } = yearWindow(year);
  const events = await listUserEvents(userId, fromIso, toIso);
  const stats = summarize(year, events, preview);
  if (preview && stats.totalEvents === 0) return demoWrapped(year);
  return stats;
}
