import { clean, limited, readJson } from "@/lib/guard";

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const memory: Set<string> = ((globalThis as { waitlist?: Set<string> }).waitlist ??= new Set());

async function store(email: string, plan: string) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  const entry = { email, plan };
  if (!url || !key) {
    memory.add(`${plan}:${email}`);
    return;
  }
  const res = await fetch(`${url}/rest/v1/waitlist`, {
    method: "POST",
    cache: "no-store",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(entry),
  });
  if (!res.ok && res.status !== 409) throw new Error(`Database error ${res.status}`);
}

export async function POST(req: Request) {
  if (limited(req, 5, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 2048);
  if (!b) return fail("Enter a valid email.");
  let email: string;
  try {
    email = clean(b.email, 254).toLowerCase();
  } catch {
    return fail("Enter a valid email.");
  }
  if (!EMAIL.test(email)) return fail("Enter a valid email.");
  const plan = typeof b.plan === "string" ? b.plan.toLowerCase() : "";
  if (plan !== "plus" && plan !== "premium") return fail("Choose a plan waitlist.");
  try {
    await store(email, plan);
  } catch {
    return fail("Couldn't join the waitlist right now. Try again.", 503);
  }
  return Response.json({ ok: true });
}
