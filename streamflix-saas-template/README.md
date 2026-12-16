# StreamFlix — Streaming SaaS Template

Netflix-style streaming platform template: catalog, HLS player, subscriptions (Stripe), admin dashboard. Next.js 15 · React 19 · TypeScript · Tailwind · shadcn/ui (Radix) · Magic UI-style effects · Embla · hls.js · Prisma schema.

Runs with **zero external services** (demo provider). Demo logins: `demo@streamflix.dev` (Standard) · `admin@streamflix.dev` (admin).

```bash
cp .env.example .env
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm test && npm run build
```

## Read first
- [DESIGN.md](DESIGN.md) design system · [docs/PLAN.md](docs/PLAN.md) whole plan · [docs/AUDIT.md](docs/AUDIT.md) **where every control lives** · [docs/README.md](docs/README.md) full index.

## Centralised layout
```
src/config/   site.ts (brand) · routes.ts (access table) · env.ts (env parsing)
src/lib/      access.ts (authz) · auth.ts (session) · plans.ts · data/ (provider) · integrations/ (Stripe, video)
src/app/      pages · actions.ts (all mutations) · api/
src/components/ui (shadcn) · magic (effects) · composites
```
> ⚠️ Demo auth is intentionally insecure; replace before production (docs/SECURITY.md).
