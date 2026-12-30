import { limited, readJson } from "@/lib/guard";
import { isEventType, track, validUserId } from "@/lib/track";

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const SLUG = /^[A-Za-z0-9_-]{8,64}$/;

export async function POST(req: Request) {
  if (limited(req, 60, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 4096);
  if (!b) return fail("Invalid request.");
  if (!validUserId(b.userId)) return fail("Invalid visitor.");
  if (!isEventType(b.eventType)) return fail("Unknown event.");
  const giftId = typeof b.giftId === "string" && SLUG.test(b.giftId) ? b.giftId : null;
  const occasion = typeof b.occasion === "string" && /^[a-z0-9_-]{2,40}$/i.test(b.occasion) ? b.occasion : null;
  const meta = b.meta && typeof b.meta === "object" && !Array.isArray(b.meta) ? (b.meta as Record<string, unknown>) : {};
  await track(b.userId, b.eventType, { giftId, occasion, meta });
  return Response.json({ ok: true });
}
