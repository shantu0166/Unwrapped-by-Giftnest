import { randomBytes } from "node:crypto";
import { paymentsOn, plans } from "@/config/site";
import { templates } from "@/config/templates";
import { clean, limited } from "@/lib/guard";
import { insertGift } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (limited(req)) return fail("Too many tries. Wait a minute.", 429);
  const b = await req.json().catch(() => null);
  const plan = plans.find((p) => p.id === b?.plan && (p.id === "free" || (paymentsOn && p.id === "clean")));
  if (!plan || !templates.some((t) => t.id === b?.template)) return fail("Choose a design and plan.");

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
      });
      if (!res.ok) return fail("Payment could not start. Try again.", 502);
      orderId = (await res.json()).id;
    }
    const slug = randomBytes(16).toString("base64url");
    await insertGift({ slug, template: b.template, plan: plan.id, ...fields, order_id: orderId, paid: !plan.price, delete_token: randomBytes(16).toString("base64url") });
    // The link is only returned once nothing is left to pay.
    return Response.json(plan.price ? { orderId, keyId: id, amount: plan.price * 100 } : { slug });
  } catch {
    return fail("Couldn’t save your gift. Try again.", 500);
  }
}
