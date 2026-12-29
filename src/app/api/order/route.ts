import { randomBytes } from "node:crypto";
import { paymentsOn, plans } from "@/config/site";
import { templates } from "@/config/templates";
import { clean, limited, readJson } from "@/lib/guard";
import { insertGift } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (limited(req, 10, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 4096);
  if (!b) return fail("Choose a design and plan.");
  const planId = typeof b.plan === "string" ? b.plan : "";
  const templateId = typeof b.template === "string" ? b.template : "";
  const plan = plans.find((p) => p.id === planId && (p.id === "free" || (paymentsOn && p.id === "clean")));
  if (!plan || !templates.some((t) => t.id === templateId)) return fail("Choose a design and plan.");

  let fields;
  try {
    fields = { to_name: clean(b.to, 40), from_name: clean(b.from, 40), message: clean(b.message, 280) };
  } catch (e) {
    return fail((e as Error).message);
  }

  try {
    let orderId: string | null = null;
    const id = process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (plan.price) {
      if (!id || !secret) return fail("Payments are not set up yet. Choose the free card.", 503);
      const res = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}` },
        body: JSON.stringify({ amount: plan.price * 100, currency: "INR" }),
        cache: "no-store",
      });
      if (!res.ok) return fail("Payment could not start. Try again.", 502);
      const created: unknown = await res.json();
      const maybeId = created && typeof created === "object" ? (created as { id?: unknown }).id : null;
      if (typeof maybeId !== "string" || !/^order_[A-Za-z0-9]{6,64}$/.test(maybeId)) return fail("Payment could not start. Try again.", 502);
      orderId = maybeId;
    }
    const slug = randomBytes(16).toString("base64url");
    await insertGift({ slug, template: templateId, plan: plan.id, ...fields, order_id: orderId, paid: !plan.price, delete_token: randomBytes(16).toString("base64url") });
    // The link is only returned once nothing is left to pay.
    return Response.json(plan.price ? { orderId, keyId: id, amount: plan.price * 100 } : { slug });
  } catch {
    return fail("Couldn't save your gift. Try again.", 500);
  }
}
