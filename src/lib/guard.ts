const hits = new Map<string, number[]>();
const MAX_TRACKED = 5_000;
const BLOCKED = /\b(fuck|bitch|bastard|chutiya|madarchod|bhenchod|otp|password)\b|https?:|www\./i;
const UNSAFE_CHARS = /[\u0000-\u001F\u007F-\u009F\u200B-\u200D\u2060\uFEFF]/g;

function clientIp(req: Request) {
  const real = req.headers.get("x-real-ip")?.trim();
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return real || forwarded || "local";
}

function prune(now: number, ms: number) {
  for (const [ip, times] of hits) {
    const recent = times.filter((t) => now - t < ms);
    if (recent.length) hits.set(ip, recent);
    else hits.delete(ip);
    if (hits.size <= MAX_TRACKED) break;
  }
}

// Per-server-instance limit. Use a shared store (e.g. Upstash) at scale.
export function limited(req: Request, max = 10, ms = 60_000) {
  const ip = clientIp(req);
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < ms);
  if (recent.length >= max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > MAX_TRACKED) prune(now, ms);
  return false;
}

export async function readJson(req: Request, maxBytes = 4096): Promise<Record<string, unknown> | null> {
  const type = req.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (type !== "application/json" || !req.body) return null;
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(Buffer.concat(chunks)));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function clean(v: unknown, max: number) {
  if (typeof v !== "string") throw new Error(`Fill in every field (up to ${max} characters).`);
  const s = v.normalize("NFKC").replace(UNSAFE_CHARS, " ").replace(/\s+/g, " ").trim();
  if (!s || s.length > max) throw new Error(`Fill in every field (up to ${max} characters).`);
  if (BLOCKED.test(s)) throw new Error("Please remove links or offensive words.");
  return s;
}
