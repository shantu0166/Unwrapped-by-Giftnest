import { limited, readJson } from "@/lib/guard";
import { deleteUserEvents, validUserId } from "@/lib/track";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (limited(req, 10, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 1024);
  if (!b) return fail("Invalid request.");
  if (!validUserId(b.userId)) return fail("Invalid visitor.");
  const ok = await deleteUserEvents(b.userId);
  if (!ok) return fail("Couldn't clear your Wrapped data right now.", 503);
  return Response.json({ ok: true });
}
