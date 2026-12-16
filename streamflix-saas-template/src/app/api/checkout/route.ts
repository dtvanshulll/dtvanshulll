import { NextResponse } from "next/server";
import { env } from "@/config/env";
import { getSessionUser } from "@/lib/auth";
import { isPlanId } from "@/lib/plans";
import { getStripe, priceIdFor } from "@/lib/integrations/stripe";

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const plan = new URL(req.url).searchParams.get("plan");
  const stripe = getStripe();
  if (!isPlanId(plan) || plan === "free") return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  const price = priceIdFor(plan);
  if (!stripe || !price) return NextResponse.json({ error: "Billing not configured" }, { status: 501 });
  const s = await stripe.checkout.sessions.create({
    mode: "subscription", line_items: [{ price, quantity: 1 }], customer_email: user.email,
    client_reference_id: user.id, success_url: `${env.NEXT_PUBLIC_APP_URL}/account?success=1`, cancel_url: `${env.NEXT_PUBLIC_APP_URL}/pricing`,
  });
  return NextResponse.redirect(s.url!, 303);
}
