/**
 * CENTRAL: every authorization decision in the app lives here.
 * Pure functions (testable) + server guards. Never re-implement checks elsewhere.
 */
import { redirect } from "next/navigation";
import { planRank } from "./plans";
import type { Title, User } from "./types";
import { getSessionUser } from "./auth";

export function canWatch(user: User | null, title: Pick<Title, "minPlan">): boolean {
  if (!user) return false;
  return planRank(user.plan) >= planRank(title.minPlan);
}
export const isAdmin = (user: User | null) => user?.role === "admin";

export async function requireUser(): Promise<User> {
  const u = await getSessionUser();
  if (!u) redirect("/login");
  return u;
}
export async function requireAdmin(): Promise<User> {
  const u = await requireUser();
  if (!isAdmin(u)) redirect("/browse");
  return u;
}
