import { NextResponse } from "next/server";
import { env } from "@/config/env";
import { data } from "@/lib/data";
import { getStripe, planForPrice } from "@/lib/integrations/stripe";

/** Signature-verified. TODO(prod): persist event ids for idempotency (docs/BILLING.md). */
export async function POST(req: Request) {
  const stripe = getStripe();
  const sig = req.headers.get("stripe-signature");
  if (!stripe || !sig || !env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Not configured" }, { status: 501 });
  let event;
  try { event = stripe.webhooks.constructEvent(await req.text(), sig, env.STRIPE_WEBHOOK_SECRET); }
  catch { return NextResponse.json({ error: "Bad signature" }, { status: 400 }); }

  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    const items = await stripe.checkout.sessions.listLineItems(s.id);
    const plan = planForPrice(items.data[0]?.price?.id ?? "");
    if (plan && s.client_reference_id) data.setPlan(s.client_reference_id, plan);
  }
  return NextResponse.json({ received: true });
}
