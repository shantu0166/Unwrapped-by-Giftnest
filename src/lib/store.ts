import "server-only";

export type GiftStatus = "pending" | "active";

export type Gift = {
  slug: string;
  template: string;
  plan: string;
  to_name: string;
  from_name: string;
  message: string;
  photo_url: string | null;
  music_url: string | null;
  video_url: string | null;
  custom_animation: boolean;
  password_hash: string | null;
  order_id: string | null;
  paid: boolean;
  status: GiftStatus;
  delete_token: string;
  expires_at: string;
};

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
    if (g) {
      g.paid = true;
      g.status = "active";
    }
    return g;
  }
  return (await db(`gifts?order_id=eq.${encodeURIComponent(orderId)}`, { method: "PATCH", body: JSON.stringify({ paid: true, status: "active" }) }))[0];
}

export async function getGift(slug: string) {
  return local() ? memory.get(slug) : (await db(`gifts?slug=eq.${encodeURIComponent(slug)}`, { method: "GET" }))[0];
}

export async function getGiftByOrderId(orderId: string) {
  if (local()) return [...memory.values()].find((x) => x.order_id === orderId);
  return (await db(`gifts?order_id=eq.${encodeURIComponent(orderId)}`, { method: "GET" }))[0];
}
