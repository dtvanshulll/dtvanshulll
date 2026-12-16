"use server";
/** CENTRAL: all mutations (server actions). Each starts with its auth guard — audit here. */
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { data } from "@/lib/data";
import { clearSession, getSessionUser, setSession } from "@/lib/auth";
import { requireAdmin, requireUser } from "@/lib/access";
import { isPlanId } from "@/lib/plans";
import { stripeEnabled } from "@/config/env";

const creds = z.object({ email: z.string().email(), name: z.string().min(1).max(80).optional() });
const safeNext = (n: FormDataEntryValue | null) => (typeof n === "string" && n.startsWith("/") && !n.startsWith("//") ? n : "/browse");

export async function login(_: unknown, f: FormData) {
  const p = creds.safeParse({ email: f.get("email") });
  if (!p.success) return { error: "Enter a valid email." };
  const u = data.findUserByEmail(p.data.email);
  if (!u) return { error: "No account found. Try demo@streamflix.dev or sign up." };
  await setSession(u.id);
  redirect(safeNext(f.get("next")));
}
export async function signup(_: unknown, f: FormData) {
  const p = creds.safeParse({ email: f.get("email"), name: f.get("name") ?? "" });
  if (!p.success || !p.data.name) return { error: "Name and a valid email are required." };
  if (data.findUserByEmail(p.data.email)) return { error: "Email already registered." };
  const u = data.createUser({ email: p.data.email, name: p.data.name });
  await setSession(u.id);
  redirect("/pricing");
}
export async function logout() { await clearSession(); redirect("/"); }

export async function selectPlan(f: FormData) {
  const plan = f.get("plan");
  if (!isPlanId(plan)) return;
  const u = await getSessionUser();
  if (!u) redirect("/signup");
  if (plan !== "free" && stripeEnabled) redirect(`/api/checkout?plan=${plan}`); // real flow: see api/checkout
  data.setPlan(u.id, plan); // demo mode only
  revalidatePath("/", "layout");
  redirect("/account");
}
export async function toggleMyList(f: FormData) {
  const u = await requireUser();
  const id = String(f.get("titleId") ?? "");
  if (data.getTitle(id)) data.toggleList(u.id, id);
  revalidatePath("/my-list"); revalidatePath(`/title/${id}`);
}
export async function setPublished(f: FormData) {
  await requireAdmin();
  data.setPublished(String(f.get("titleId")), f.get("published") === "true");
  revalidatePath("/admin/content"); revalidatePath("/browse");
}
