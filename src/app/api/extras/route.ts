import { clean, limited, readJson } from "@/lib/guard";
import { isMood, type GiftExtras, type TimelineItem } from "@/lib/extras-types";
import { saveExtras } from "@/lib/extras";
import { getGift } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const SLUG = /^[A-Za-z0-9_-]{10,64}$/;

function httpsLink(v: unknown): string {
  if (typeof v !== "string" || !v.trim()) return "";
  const s = v.trim();
  if (s.length > 600) throw new Error("Photo link is too long.");
  const u = new URL(s);
  if (u.protocol !== "https:" || !u.hostname || u.username || u.password) throw new Error("Photo needs a valid https link.");
  return s;
}

function parseTimeline(v: unknown): TimelineItem[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Error("Timeline must be a list.");
  if (v.length > 8) throw new Error("Add up to 8 memories.");
  const out: TimelineItem[] = [];
  for (const raw of v) {
    const r = (raw ?? {}) as Record<string, unknown>;
    if (!r.title && !r.date && !r.note && !r.photoUrl) continue;
    let date = "";
    let title = "";
    let note = "";
    let photoUrl = "";
    try {
      date = clean(r.date, 40);
      title = clean(r.title, 80);
      note = r.note ? clean(r.note, 180) : "";
      photoUrl = httpsLink(r.photoUrl);
    } catch (e) {
      throw new Error((e as Error).message);
    }
    out.push({ date, title, note, photoUrl });
  }
  return out;
}

export async function POST(req: Request) {
  if (limited(req, 20, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 8192);
  if (!b) return fail("Invalid request.");

  const slug = typeof b.slug === "string" ? b.slug.trim() : "";
  if (!SLUG.test(slug)) return fail("Invalid gift link.");

  let mood: GiftExtras["mood"] = null;
  if (b.mood !== undefined && b.mood !== null && b.mood !== "") {
    if (!isMood(b.mood)) return fail("Unknown mood theme.");
    mood = b.mood;
  }

  let unlockAt: string | null = null;
  if (b.unlockAt !== undefined && b.unlockAt !== null && b.unlockAt !== "") {
    if (typeof b.unlockAt !== "string") return fail("Invalid unlock time.");
    const ms = Date.parse(b.unlockAt);
    if (!Number.isFinite(ms)) return fail("Invalid unlock time.");
    unlockAt = new Date(ms).toISOString();
  }

  let timeline: TimelineItem[];
  try {
    timeline = parseTimeline(b.timeline);
  } catch (e) {
    return fail((e as Error).message);
  }

  let lookingForward = "";
  const rawWish = typeof b.lookingForward === "string" ? b.lookingForward.trim() : b.lookingForward;
  if (rawWish !== undefined && rawWish !== null && rawWish !== "") {
    if (typeof rawWish !== "string") return fail("Invalid wish.");
    try {
      lookingForward = clean(rawWish, 80);
    } catch (e) {
      return fail((e as Error).message);
    }
  }

  try {
    const gift = await getGift(slug);
    if (!gift) return fail("Gift not found.", 404);
  } catch {
    return fail("Couldn't reach the gift store.", 503);
  }

  const ok = await saveExtras(slug, { unlockAt, mood, timeline, lookingForward });
  if (!ok) return fail("Couldn't save extras right now.", 503);
  return Response.json({ ok: true });
}
