/** CENTRAL: all Stripe access. Returns null client when unconfigured (demo mode). */
import Stripe from "stripe";
import { env, stripeEnabled } from "@/config/env";
import type { PlanId } from "../types";

let client: Stripe | null = null;
export function getStripe(): Stripe | null {
  if (!stripeEnabled) return null;
  return (client ??= new Stripe(env.STRIPE_SECRET_KEY!));
}

export function priceIdFor(plan: PlanId): string | undefined {
  return plan === "standard" ? env.STRIPE_PRICE_STANDARD : plan === "premium" ? env.STRIPE_PRICE_PREMIUM : undefined;
}
export function planForPrice(priceId: string): PlanId | null {
  if (priceId === env.STRIPE_PRICE_STANDARD) return "standard";
  if (priceId === env.STRIPE_PRICE_PREMIUM) return "premium";
  return null;
}
