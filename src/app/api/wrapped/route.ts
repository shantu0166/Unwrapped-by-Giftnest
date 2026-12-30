import { limited, readJson } from "@/lib/guard";
import { getWrappedStats, nextWrappedOpening, previewAllowed, wrappedYearOpen } from "@/lib/wrapped";
import { validUserId } from "@/lib/track";

const fail = (error: string, status = 400, extra: object = {}) => Response.json({ error, ...extra }, { status });

export async function GET(req: Request) {
  if (limited(req, 60, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const sp = new URL(req.url).searchParams;
  const year = Number(sp.get("year"));
  if (!Number.isInteger(year) || year < 2024 || year > 2100) return fail("Unknown Wrapped year.");
  const userId = sp.get("userId");
  if (!validUserId(userId)) return fail("Invalid visitor.");
  const preview = previewAllowed(sp.get("preview"));
  if (!preview && !wrappedYearOpen(year)) {
    return fail("Wrapped isn't open yet.", 403, { open: false, openAt: nextWrappedOpening().getTime() });
  }
  const stats = await getWrappedStats(userId, year, preview);
  return Response.json(stats);
}
