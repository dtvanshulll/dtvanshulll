# Architecture

```
Browser ──► Next.js (App Router, RSC) ──► Data layer (Provider interface)
   │              │                         ├─ DemoProvider (in-memory seed)
   │              ├─ Route handlers         └─ PrismaProvider (Postgres)  [M10]
   │              │   /api/checkout ─► Stripe
   │              │   /api/webhooks/stripe ◄─ Stripe
   │              │   /api/progress
   │              └─ Middleware (auth gate for /account, /admin, /watch)
   └─ HLS.js player ◄── CDN / Mux playback URL (signed)
```

## Layers
1. **UI** `src/components` (shadcn primitives in `components/ui`, composites outside).
2. **Routes** `src/app` — route groups: `(marketing)`, `(app)`, `(auth)`, `admin`.
3. **Domain** `src/lib` — `types.ts`, `entitlements.ts`, `plans.ts`, `format.ts`.
4. **Data** `src/lib/data` — `provider.ts` interface, `demo.ts`, `seed.ts`; swap via `DATA_PROVIDER` env.
5. **Auth** `src/lib/auth.ts` — session helpers. Demo = signed-less cookie (INSECURE); production = Auth.js.
6. **Billing** `src/lib/stripe.ts` — lazily constructed; absent keys → demo checkout.

## Route map
`/` landing · `/pricing` · `/login` · `/signup` · `/browse` · `/search` · `/title/[id]` · `/watch/[id]` · `/my-list` · `/account` · `/admin` · `/admin/content`

## Key decisions
See [adr/](adr). Server Components fetch via provider; client components only for interactivity (player, carousel, forms, search input).

## Scaling notes
Static-generate marketing; ISR (`revalidate=300`) on catalog; CDN for video segments; Postgres + connection pooling; queue (e.g. Inngest/SQS) for transcode webhooks.

## Centralisation rules (audit-friendly)
One home per concern — see [AUDIT.md](AUDIT.md): routes→`config/routes.ts`, authz→`lib/access.ts`, env→`config/env.ts`, vendors→`lib/integrations/`, mutations→`app/actions.ts`, data→`lib/data` (`data` singleton). New code must not bypass these.
