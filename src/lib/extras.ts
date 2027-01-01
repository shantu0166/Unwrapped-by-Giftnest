import "server-only";
import { EMPTY_EXTRAS, emptyReactionCounts, type GiftExtras, type Reaction, type ReactionCounts, type TimelineItem } from "./extras-types";

type Memory = {
  extras: Map<string, GiftExtras>;
  reactions: Map<string, Reaction[]>;
};

const memory: Memory = ((globalThis as { giftExtrasStore?: Memory }).giftExtrasStore ??= {
  extras: new Map(),
  reactions: new Map(),
});

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

function rest(path: string, init: RequestInit) {
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
  });
}

function cleanTimeline(v: unknown): TimelineItem[] {
  if (!Array.isArray(v)) return [];
  return v.slice(0, 8).map((raw) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    return {
      date: typeof r.date === "string" ? r.date.slice(0, 40) : "",
      title: typeof r.title === "string" ? r.title.slice(0, 80) : "",
      note: typeof r.note === "string" ? r.note.slice(0, 180) : "",
      photoUrl: typeof r.photoUrl === "string" ? r.photoUrl.slice(0, 600) : "",
    };
  });
}

export async function getExtras(slug: string): Promise<GiftExtras> {
  if (!url || !key) return memory.extras.get(slug) ?? EMPTY_EXTRAS;
  try {
    const res = await rest(`gift_extras?slug=eq.${encodeURIComponent(slug)}&select=*`, { method: "GET" });
    if (!res.ok) return EMPTY_EXTRAS;
    const rows = (await res.json()) as Array<{ unlock_at?: string | null; mood?: GiftExtras["mood"] | null; timeline?: unknown; looking_forward?: string | null }>;
    const row = rows[0];
    if (!row) return EMPTY_EXTRAS;
    return {
      unlockAt: row.unlock_at ?? null,
      mood: row.mood ?? null,
      timeline: cleanTimeline(row.timeline),
      lookingForward: typeof row.looking_forward === "string" ? row.looking_forward.slice(0, 80) : "",
    };
  } catch {
    return EMPTY_EXTRAS;
  }
}

export async function saveExtras(slug: string, extras: GiftExtras): Promise<boolean> {
  const safe: GiftExtras = {
    unlockAt: extras.unlockAt,
    mood: extras.mood,
    timeline: cleanTimeline(extras.timeline),
    lookingForward: typeof extras.lookingForward === "string" ? extras.lookingForward.trim().slice(0, 80) : "",
  };
  if (!url || !key) {
    memory.extras.set(slug, safe);
    return true;
  }
  try {
    const res = await rest("gift_extras?on_conflict=slug", {
      method: "POST",
      headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation" },
      body: JSON.stringify({
        slug,
        unlock_at: safe.unlockAt,
        mood: safe.mood,
        timeline: safe.timeline,
        ...(safe.lookingForward ? { looking_forward: safe.lookingForward } : {}),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function addReaction(slug: string, reaction: Reaction): Promise<boolean> {
  if (!url || !key) {
    const list = memory.reactions.get(slug) ?? [];
    list.push(reaction);
    memory.reactions.set(slug, list);
    return true;
  }
  try {
    const res = await rest("gift_reactions", {
      method: "POST",
      headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ slug, reaction }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function getReactions(slug: string): Promise<ReactionCounts> {
  const counts = emptyReactionCounts();
  if (!url || !key) {
    for (const r of memory.reactions.get(slug) ?? []) counts[r] += 1;
    return counts;
  }
  try {
    const res = await rest(`gift_reactions?slug=eq.${encodeURIComponent(slug)}&select=reaction`, { method: "GET" });
    if (!res.ok) return counts;
    const rows = (await res.json()) as Array<{ reaction?: Reaction }>;
    for (const row of rows) if (row.reaction && row.reaction in counts) counts[row.reaction] += 1;
  } catch {
    /* database unavailable: report no reactions */
  }
  return counts;
}
