import "server-only";
import { EVENT_TYPES, isEventType, type EventType } from "./events-types";

export { EVENT_TYPES, isEventType };
export type { EventType };

export type TrackOptions = {
  giftId?: string | null;
  occasion?: string | null;
  meta?: Record<string, unknown>;
};

export type UserEvent = {
  user_id: string;
  event_type: EventType;
  gift_id: string | null;
  occasion: string | null;
  meta: Record<string, unknown>;
  created_at: string;
};

const memory: UserEvent[] = ((globalThis as { userEvents?: UserEvent[] }).userEvents ??= []);
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
const USER = /^[A-Za-z0-9_-]{8,64}$/;

export function validUserId(v: unknown): v is string {
  return typeof v === "string" && USER.test(v);
}

function cleanMeta(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  try {
    const s = JSON.stringify(v);
    if (s.length > 2048) return {};
    return JSON.parse(s) as Record<string, unknown>;
  } catch {
    return {};
  }
}

// Server-side, silent analytics: never throws and never blocks the user's flow.
export async function track(userId: string, eventType: EventType, opts: TrackOptions = {}): Promise<void> {
  try {
    if (!validUserId(userId) || !isEventType(eventType)) return;
    const row = {
      user_id: userId,
      event_type: eventType,
      gift_id: typeof opts.giftId === "string" ? opts.giftId.slice(0, 64) : null,
      occasion: typeof opts.occasion === "string" ? opts.occasion.slice(0, 40) : null,
      meta: cleanMeta(opts.meta),
    };
    if (!url || !key) {
      memory.push({ ...row, created_at: new Date().toISOString() });
      if (memory.length > 5000) memory.splice(0, memory.length - 5000);
      return;
    }
    await fetch(`${url}/rest/v1/user_events`, {
      method: "POST",
      cache: "no-store",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
  } catch {
    /* analytics must fail gracefully */
  }
}

export async function listUserEvents(userId: string, fromIso: string, toIso: string): Promise<UserEvent[]> {
  if (!validUserId(userId)) return [];
  if (!url || !key) {
    return memory.filter((e) => e.user_id === userId && e.created_at >= fromIso && e.created_at < toIso);
  }
  try {
    const q = `user_events?user_id=eq.${encodeURIComponent(userId)}&created_at=gte.${encodeURIComponent(fromIso)}&created_at=lt.${encodeURIComponent(toIso)}&order=created_at.asc&select=user_id,event_type,gift_id,occasion,meta,created_at`;
    const res = await fetch(`${url}/rest/v1/${q}`, {
      cache: "no-store",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<Partial<UserEvent>>;
    return rows
      .filter((r) => isEventType(r.event_type))
      .map((r) => ({
        user_id: userId,
        event_type: r.event_type as EventType,
        gift_id: r.gift_id ?? null,
        occasion: r.occasion ?? null,
        meta: cleanMeta(r.meta),
        created_at: r.created_at ?? new Date().toISOString(),
      }));
  } catch {
    return [];
  }
}

export async function deleteUserEvents(userId: string): Promise<boolean> {
  if (!validUserId(userId)) return false;
  if (!url || !key) {
    for (let i = memory.length - 1; i >= 0; i--) if (memory[i].user_id === userId) memory.splice(i, 1);
    return true;
  }
  try {
    const res = await fetch(`${url}/rest/v1/user_events?user_id=eq.${encodeURIComponent(userId)}`, {
      method: "DELETE",
      cache: "no-store",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    });
    return res.ok;
  } catch {
    return false;
  }
}
