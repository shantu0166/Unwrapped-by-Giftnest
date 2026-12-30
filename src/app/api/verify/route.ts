import { createHmac, timingSafeEqual } from "node:crypto";
import { limited, readJson } from "@/lib/guard";
import { getPlan, plans } from "@/lib/plans";
import { getGiftByOrderId, markPaid } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

const ORDER_ID = /^order_[A-Za-z0-9]{6,64}$/;
const PAYMENT_ID = /^pay_[A-Za-z0-9]{6,64}$/;
const SIGNATURE = /^[a-f0-9]{64}$/i;

export async function POST(req: Request) {
  if (limited(req, 30, 60_000)) return fail("Too many tries. Wait a minute.", 429);
  const b = await readJson(req, 2048);
  const orderId = b?.razorpay_order_id;
  const paymentId = b?.razorpay_payment_id;
  const signature = b?.razorpay_signature;
  if (
    typeof orderId !== "string" || !ORDER_ID.test(orderId) ||
    typeof paymentId !== "string" || !PAYMENT_ID.test(paymentId) ||
    typeof signature !== "string" || !SIGNATURE.test(signature)
  ) {
    return fail("Payment details are missing.");
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return fail("Payments are not connected yet.", 503);

  const expected = Buffer.from(createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex"));
  const got = Buffer.from(signature.toLowerCase());
  if (got.length !== expected.length || !timingSafeEqual(got, expected)) return fail("Payment could not be verified.");

  type RazorpayPayment = { id?: unknown; order_id?: unknown; amount?: unknown; currency?: unknown; status?: unknown };
  type RazorpayOrder = { id?: unknown; amount?: unknown; currency?: unknown; status?: unknown };
  let payment: RazorpayPayment;
  let order: RazorpayOrder;
  // TODO(payments): When the final payment provider is connected, keep these
  // server-side checks (signature, order id, amount and paid status) in place.
  try {
    const auth = `Basic ${Buffer.from(`${keyId}:${secret}`).toString("base64")}`;
    const [pRes, oRes] = await Promise.all([
      fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, { headers: { Authorization: auth }, cache: "no-store" }),
      fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: auth }, cache: "no-store" }),
    ]);
    if (!pRes.ok || !oRes.ok) return fail("Payment could not be verified.", 502);
    payment = (await pRes.json()) as RazorpayPayment;
    order = (await oRes.json()) as RazorpayOrder;
  } catch {
    return fail("Could not reach the payment provider. Try again.", 502);
  }

  const expectedAmounts = new Set(plans.filter((p) => p.price > 0).map((p) => p.price));
  const amountOk = typeof payment.amount === "number" && typeof order.amount === "number" && payment.amount === order.amount && expectedAmounts.has(order.amount);
  const statusOk =
    (payment.status === "captured" || payment.status === "authorized") &&
    (order.status === "paid" || (order.status === "attempted" && payment.status === "authorized"));
  if (
    payment.id !== paymentId ||
    payment.order_id !== orderId ||
    order.id !== orderId ||
    payment.currency !== "INR" ||
    order.currency !== "INR" ||
    !amountOk ||
    !statusOk
  ) {
    return fail("Payment could not be verified.");
  }

  try {
    const pending = await getGiftByOrderId(orderId);
    if (!pending) return fail("Gift not found.", 404);
    const plan = getPlan(pending.plan);
    if (!plan || plan.price !== order.amount) return fail("Payment could not be verified.");
    if (pending.status === "active" && pending.paid) return Response.json({ slug: pending.slug });
    if (pending.status !== "pending") return fail("Payment could not be verified.");
    const gift = await markPaid(orderId);
    return gift ? Response.json({ slug: gift.slug }) : fail("Gift not found.", 404);
  } catch {
    return fail("Paid, but the gift didn't update. Keep your payment ID and contact us.", 500);
  }
}
