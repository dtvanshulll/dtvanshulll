# Audit Map — where every control lives

The template is **centralised by design**: each cross-cutting concern has exactly one home. To audit, read these files only.

| Concern | Single source of truth | What to check |
|---|---|---|
| Who may open which route | `src/config/routes.ts` (`ROUTE_ACCESS`) | table is complete; default for unknown paths is `public` → add new private routes here |
| Route enforcement (coarse) | `src/middleware.ts` | cookie presence for `user`/`admin` routes; JSON 401 for `/api/*` |
| Role + entitlement decisions | `src/lib/access.ts` | `canWatch`, `requireUser`, `requireAdmin`; `/admin/*` guarded once in `src/app/admin/layout.tsx` |
| Sessions/auth | `src/lib/auth.ts` (+ `auth-cookie.ts`) | **demo cookie is unsigned/insecure** — replace with Auth.js |
| All mutations | `src/app/actions.ts` | each action begins with a guard; inputs validated with zod; `next` redirect is same-origin only |
| Env / secrets | `src/config/env.ts` | only file reading `process.env` (except public `site.url`) |
| Third-party calls | `src/lib/integrations/*` | Stripe, video playback; nothing else talks to vendors |
| Webhooks | `src/app/api/webhooks/stripe/route.ts` | signature verified; idempotency TODO (`StripeEvent` model ready) |
| Data access | `src/lib/data/provider.ts` (interface) | all reads/writes go through `data`; swap implementation in `data/index.ts` |
| Plans & prices | `src/lib/plans.ts` | single catalog |
| Brand/copy/nav | `src/config/site.ts` | |
| Design tokens | `src/app/globals.css` + `DESIGN.md` | |
| Security headers | `next.config.ts` | |
| Third-party UI code | `docs/COMPONENTS.md` | provenance of every component |

## Quick audit commands
```bash
grep -rn "process.env" src            # expect: config/env.ts (+ site.ts public url)
grep -rn "from \"stripe\"" src         # expect: lib/integrations/stripe.ts only
grep -rn "requireUser\|requireAdmin\|getSessionUser" src/app   # every protected action/page
npm run typecheck && npm run lint && npm test && npm run build
```

## Known gaps (deliberate, tracked in ROADMAP)
1. Demo auth (unsigned cookie, passwordless). 2. In-memory data. 3. Webhook idempotency. 4. No rate limiting. 5. Middleware only checks cookie presence; role checks are server-side in layouts/actions.
