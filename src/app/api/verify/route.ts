import { createHmac, timingSafeEqual } from "node:crypto";
import { markPaid } from "@/lib/store";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !b?.razorpay_order_id || !b.razorpay_payment_id || !b.razorpay_signature) return fail("Payment details are missing.");
  const expected = Buffer.from(createHmac("sha256", secret).update(`${b.razorpay_order_id}|${b.razorpay_payment_id}`).digest("hex"));
  const got = Buffer.from(String(b.razorpay_signature));
  if (got.length !== expected.length || !timingSafeEqual(got, expected)) return fail("Payment could not be verified.");
  try {
    const gift = await markPaid(b.razorpay_order_id);
    return gift ? Response.json({ slug: gift.slug }) : fail("Gift not found.", 404);
  } catch {
    return fail("Paid, but the gift didn’t update. Keep your payment ID and contact us.", 500);
  }
}
