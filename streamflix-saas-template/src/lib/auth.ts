/**
 * CENTRAL: session handling. DEMO IMPLEMENTATION — INSECURE (unsigned cookie).
 * Replace this file with Auth.js (see docs/adr/0003, docs/SECURITY.md) before production.
 * Contract to keep: getSessionUser(), setSession(), clearSession(), SESSION_COOKIE.
 */
import { cookies } from "next/headers";
import { data } from "./data";
import type { User } from "./types";
import { SESSION_COOKIE } from "./auth-cookie";

export { SESSION_COOKIE };

export async function getSessionUser(): Promise<User | null> {
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  return id ? data.getUser(id) : null;
}
export async function setSession(userId: string) {
  (await cookies()).set(SESSION_COOKIE, userId, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
