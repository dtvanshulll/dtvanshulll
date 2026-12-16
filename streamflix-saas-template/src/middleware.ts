import { NextResponse, type NextRequest } from "next/server";
import { accessFor } from "@/config/routes";
import { SESSION_COOKIE } from "@/lib/auth-cookie";

/**
 * Coarse gate driven by src/config/routes.ts (edge runtime: cookie presence only).
 * Role checks (admin) and entitlements happen server-side in src/lib/access.ts.
 */
export function middleware(req: NextRequest) {
  const access = accessFor(req.nextUrl.pathname);
  if (access !== "public" && !req.cookies.get(SESSION_COOKIE)) {
    if (req.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
