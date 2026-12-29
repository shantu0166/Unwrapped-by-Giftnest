const hits = new Map<string, number[]>();

// Per-server-instance limit. Use a shared store (e.g. Upstash) at scale.
export function limited(req: Request, max = 10, ms = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < ms);
  hits.set(ip, [...recent, now]);
  return recent.length >= max;
}

const blocked = /\b(fuck|bitch|bastard|chutiya|madarchod|bhenchod|otp|password)\b|https?:|www\./i;

export function clean(v: unknown, max: number) {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s || s.length > max) throw new Error(`Fill in every field (up to ${max} characters).`);
  if (blocked.test(s)) throw new Error("Please remove links or offensive words.");
  return s;
}
