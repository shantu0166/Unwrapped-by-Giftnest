import "server-only";

export type Gift = { slug: string; template: string; plan: string; to_name: string; from_name: string; message: string; order_id: string | null; paid: boolean; delete_token: string };

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
// Without Supabase keys, `npm run dev` keeps gifts in memory until restart.
const memory: Map<string, Gift> = ((globalThis as { gifts?: Map<string, Gift> }).gifts ??= new Map());

function local() {
  if (url && key) return false;
  if (process.env.NODE_ENV === "production") throw new Error("Database is not configured");
  return true;
}

async function db(path: string, init: RequestInit) {
  const res = await fetch(`${url}/rest/v1/${path}`, { ...init, cache: "no-store", headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" } });
  if (!res.ok) throw new Error(`Database error ${res.status}`);
  return (await res.json()) as Gift[];
}

export async function insertGift(g: Gift) {
  if (local()) memory.set(g.slug, g);
  else await db("gifts", { method: "POST", body: JSON.stringify(g) });
}

export async function markPaid(orderId: string) {
  if (local()) {
    const g = [...memory.values()].find((x) => x.order_id === orderId);
    if (g) g.paid = true;
    return g;
  }
  return (await db(`gifts?order_id=eq.${encodeURIComponent(orderId)}`, { method: "PATCH", body: JSON.stringify({ paid: true }) }))[0];
}

export async function getGift(slug: string) {
  const g = local() ? memory.get(slug) : (await db(`gifts?slug=eq.${encodeURIComponent(slug)}&expires_at=gt.${new Date().toISOString()}`, { method: "GET" }))[0];
  return g?.paid ? g : undefined;
}
