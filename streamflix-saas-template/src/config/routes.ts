/**
 * CENTRAL: every page/API route and who may access it.
 * Middleware enforces this table; audit access control here only.
 * Longest matching prefix wins.
 */
export type Access = "public" | "user" | "admin";

export const ROUTE_ACCESS: ReadonlyArray<readonly [prefix: string, access: Access]> = [
  ["/", "public"],
  ["/pricing", "public"],
  ["/login", "public"],
  ["/signup", "public"],
  ["/browse", "public"],
  ["/search", "public"],
  ["/title", "public"],
  ["/api/search", "public"],
  ["/api/webhooks", "public"], // verified by Stripe signature, not session
  ["/watch", "user"],
  ["/my-list", "user"],
  ["/account", "user"],
  ["/api/checkout", "user"],
  ["/api/progress", "user"],
  ["/admin", "admin"],
];

export function accessFor(pathname: string): Access {
  let best: readonly [string, Access] = ["/", "public"];
  for (const r of ROUTE_ACCESS) {
    const match = r[0] === "/" ? pathname === "/" : pathname === r[0] || pathname.startsWith(r[0] + "/");
    if (match && r[0].length >= best[0].length) best = r;
  }
  return best[1];
}
