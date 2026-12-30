import { randomBytes, scryptSync } from "node:crypto";
import { templates } from "@/config/templates";
import { clean, limited, readJson } from "@/lib/guard";
import { getPlan, planAllowsTheme } from "@/lib/plans";
import { insertGift } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const DAY_MS = 86_400_000;

function requested(v: unknown) {
  return !(v === undefined || v === null || v === false || v === "");
}

function mediaLink(v: unknown, label: string) {
  if (!requested(v)) return null;
  if (typeof v !== "string") throw new Error(`${label} needs a valid https link.`);
  const s = v.trim();
  if (s.length > 600) throw new Error(`${label} link is too long.`);
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" || !u.hostname || u.username || u.password) throw new Error("bad url");
  } catch {
    throw new Error(`${label} needs a valid https link.`);
  }
  return s;
}

function hashPassword(v: unknown) {
  if (!requested(v)) return null;
  if (typeof v !== "string") throw new Error("Password must be text.");
  const p = v.normalize("NFKC");
  if (p.trim().length < 4 || p.length > 72) throw new Error("Password must be 4 to 72 characters.");
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${scryptSync(p, salt, 64).toString("hex")}`;
}

export async function POST(req: Request) {
  if (limited(req, 10, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 8192);
  if (!b) return fail("Choose a design and plan.");

  const plan = getPlan(b.plan);
  const templateId = typeof b.template === "string" ? b.template : "";
  if (!plan || !templates.some((t) => t.id === templateId)) return fail("Choose a design and plan.");
  if (!plan.limits.text) return fail("This plan does not include a text message.", 403);

  if (b.gifts !== undefined && b.gifts !== plan.limits.gifts) return fail(`The ${plan.name} plan includes ${plan.limits.gifts} gift per order.`);
  if (!planAllowsTheme(plan, templateId)) return fail(`${plan.name} includes basic wrap themes only. Upgrade for every theme.`, 403);

  const wantsPhoto = requested(b.photo);
  const wantsMusic = requested(b.music);
  const wantsVideo = requested(b.video);
  const wantsCustomAnimation = requested(b.customAnimation);
  const wantsPassword = requested(b.password);

  if (wantsPhoto && !plan.limits.photo) return fail("Photo messages need the Plus plan.", 403);
  if (wantsMusic && !plan.limits.music) return fail("Music needs the Plus plan.", 403);
  if (wantsVideo && !plan.limits.video) return fail("Video messages need the Premium plan.", 403);
  if (wantsCustomAnimation && !plan.limits.customAnimation) return fail("Custom unwrap animations need the Premium plan.", 403);
  if (wantsPassword && !plan.limits.password) return fail("Password protection needs the Premium plan.", 403);

  let fields;
  let photoUrl: string | null;
  let musicUrl: string | null;
  let videoUrl: string | null;
  let customAnimation: boolean;
  let passwordHash: string | null;
  try {
    if (wantsCustomAnimation && typeof b.customAnimation !== "boolean") throw new Error("Invalid custom animation option.");
    fields = { to_name: clean(b.to, 40), from_name: clean(b.from, 40), message: clean(b.message, 280) };
    photoUrl = mediaLink(b.photo, "Photo");
    musicUrl = mediaLink(b.music, "Music");
    videoUrl = mediaLink(b.video, "Video");
    customAnimation = b.customAnimation === true;
    passwordHash = hashPassword(b.password);
  } catch (e) {
    return fail((e as Error).message);
  }

  const isFree = plan.price === 0;
  const expiresAt = new Date(Date.now() + plan.expiryDays * DAY_MS).toISOString();
  const status = isFree ? "active" : "pending";

  try {
    let orderId: string | null = null;
    const id = process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!isFree) {
      // TODO(payments): Connect the payment provider here. Create the provider
      // order with the server-side plan.price (paise) and keep this gift status
      // "pending" until /api/verify confirms the signed payment. No new provider
      // is being integrated in this phase.
      if (!id || !secret) return fail("Payments are not connected yet. Choose the Free plan for now.", 503);
      const res = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}` },
        body: JSON.stringify({ amount: plan.price, currency: "INR" }),
        cache: "no-store",
      });
      if (!res.ok) return fail("Payment could not start. Try again.", 502);
      const created: unknown = await res.json();
      const maybeId = created && typeof created === "object" ? (created as { id?: unknown }).id : null;
      if (typeof maybeId !== "string" || !/^order_[A-Za-z0-9]{6,64}$/.test(maybeId)) return fail("Payment could not start. Try again.", 502);
      orderId = maybeId;
    }
    const slug = randomBytes(16).toString("base64url");
    await insertGift({
      slug,
      template: templateId,
      plan: plan.id,
      ...fields,
      photo_url: photoUrl,
      music_url: musicUrl,
      video_url: videoUrl,
      custom_animation: customAnimation,
      password_hash: passwordHash,
      order_id: orderId,
      paid: isFree,
      status,
      delete_token: randomBytes(16).toString("base64url"),
      expires_at: expiresAt,
    });
    // The link is only returned once nothing is left to pay.
    return Response.json(isFree ? { slug } : { orderId, keyId: id, amount: plan.price, status });
  } catch {
    return fail("Couldn't save your gift. Try again.", 500);
  }
}
