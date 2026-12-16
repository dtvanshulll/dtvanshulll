/** CENTRAL: plans, prices, limits. Stripe price IDs come from env. */
import type { PlanId } from "./types";

export interface Plan { id: PlanId; name: string; price: number; quality: string; screens: number; features: string[]; rank: number }

export const PLANS: Record<PlanId, Plan> = {
  free: { id: "free", name: "Free", price: 0, quality: "480p", screens: 1, rank: 0, features: ["Free catalog", "1 screen", "480p"] },
  standard: { id: "standard", name: "Standard", price: 9.99, quality: "1080p", screens: 2, rank: 1, features: ["Full catalog", "2 screens", "1080p HD"] },
  premium: { id: "premium", name: "Premium", price: 15.99, quality: "4K", screens: 4, rank: 2, features: ["Full catalog + early access", "4 screens", "4K + HDR"] },
};
export const PLAN_LIST = Object.values(PLANS).sort((a, b) => a.rank - b.rank);
export const planRank = (p: PlanId) => PLANS[p].rank;
export const isPlanId = (v: unknown): v is PlanId => typeof v === "string" && v in PLANS;
