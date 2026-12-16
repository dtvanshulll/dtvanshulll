# StreamFlix — Whole Plan

## 1. Vision
A production-shaped **streaming-site SaaS template**: ship a Netflix-style platform (catalog, playback, subscriptions, admin) in days instead of months. Fork, rebrand, plug in your video provider and Stripe keys.

## 2. Goals / Non-goals
**Goals:** polished consumer UI, subscription gating, admin CMS, HLS playback, clean repo structure, great docs, runs with zero external services in demo mode.
**Non-goals (v1):** native mobile/TV apps, live streaming, studio-grade DRM licensing, recommendation ML.

## 3. Approach
1. Design first: DESIGN.md + PRD + architecture + ADRs (this folder).
2. Scaffold Next.js 15 + TypeScript + Tailwind + shadcn/ui (Radix) prebuilt components.
3. Build a **data-provider abstraction**: `DemoProvider` (in-memory seed) now, `PrismaProvider` (Postgres) later — same interface.
4. Build UI top-down: layout → browse → title → watch → pricing → auth → account → admin.
5. Integrations behind env flags: Stripe, Mux/HLS, Auth.js — stubbed safely when keys absent.
6. Verify: typecheck, lint, build, unit tests.

## 4. Milestones & Status
| # | Milestone | Status |
|---|---|---|
| M0 | Docs: design, PRD, architecture, ADRs, plan | ✅ Done |
| M1 | Scaffold, tokens, shadcn components | ✅ Done |
| M2 | Marketing landing + pricing | ✅ Done |
| M3 | Browse, hero, rails, search, title detail | ✅ Done |
| M4 | Watch page + HLS player | ✅ Done |
| M5 | Auth UI + session (demo cookie) | ✅ Done |
| M6 | Account + billing + Stripe route stubs | ✅ Done |
| M7 | Admin dashboard (stats, content table) | ✅ Done |
| M8 | Prisma schema, Docker, CI | ✅ Done |
| M9 | Tests + build verification | ✅ Done |
| M8b | Centralisation pass + AUDIT.md + COMPONENTS.md | ✅ Done |
| M10 | Real Auth.js + Prisma wiring | ⏭ Next (see ROADMAP) |

## 5. Risks
- Video licensing/DRM → document, defer (VIDEO_PIPELINE.md).
- Demo auth is not secure → flagged loudly; replace in M10 before production.
- Poster images: use remote placeholder hosts configured in `next.config.ts`.

## 6. Definition of done (v1 template)
`npm run typecheck && npm run lint && npm run build && npm test` pass; every route renders; docs match code.
