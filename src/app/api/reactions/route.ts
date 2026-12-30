import { limited, readJson } from "@/lib/guard";
import { isReaction } from "@/lib/extras-types";
import { addReaction, getReactions } from "@/lib/extras";
import { getGift } from "@/lib/store";
import { track, validUserId } from "@/lib/track";

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const SLUG = /^[A-Za-z0-9_-]{10,64}$/;

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug")?.trim() ?? "";
  if (!SLUG.test(slug)) return fail("Invalid gift link.");
  return Response.json({ counts: await getReactions(slug) });
}

export async function POST(req: Request) {
  if (limited(req, 30, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 2048);
  if (!b) return fail("Invalid request.");
  const slug = typeof b.slug === "string" ? b.slug.trim() : "";
  if (!SLUG.test(slug)) return fail("Invalid gift link.");
  if (!isReaction(b.reaction)) return fail("Unknown reaction.");

  try {
    const gift = await getGift(slug);
    if (!gift || !gift.paid || gift.status !== "active") return fail("Gift not found.", 404);
  } catch {
    return fail("Couldn't reach the gift store.", 503);
  }

  const ok = await addReaction(slug, b.reaction);
  if (!ok) return fail("Couldn't save that reaction right now.", 503);
  if (validUserId(b.userId)) await track(b.userId, "reaction", { giftId: slug, meta: { reaction: b.reaction } });
  return Response.json({ ok: true, counts: await getReactions(slug) });
}
