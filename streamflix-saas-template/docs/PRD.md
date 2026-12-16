# Product Requirements

## Personas
- **Viewer (Maya):** wants to find something to watch fast, resume, manage subscription.
- **Operator (Sam):** runs the service; uploads/publishes titles, watches revenue & engagement.
- **Founder/Developer (Dev):** forks the template, rebrands, deploys.

## Core user stories
Viewer
- V1 Browse featured hero + categorized rails.
- V2 Search by title/genre; filter by type (movie/series).
- V3 Open title page: synopsis, cast, genres, episodes (series), related.
- V4 Play video (HLS), resume position, keyboard controls.
- V5 Sign up / log in / log out; pick a plan; manage plan.
- V6 My List (watchlist).
- V7 Premium content gated by plan.
Operator
- O1 Dashboard KPIs: subscribers, MRR, watch-hours, churn.
- O2 Content table: list, search, publish/unpublish, edit metadata.
- O3 (v1.1) Upload video → pipeline.
Developer
- D1 One-file rebrand (`site.ts` + tokens). D2 Demo mode w/o services. D3 Clear docs.

## Plans (default)
| Plan | Price | Quality | Screens |
|---|---|---|---|
| Free | $0 | 480p, ads-free catalog subset | 1 |
| Standard | $9.99/mo | 1080p | 2 |
| Premium | $15.99/mo | 4K | 4 |

## Functional requirements
FR1 Entitlement check `canWatch(user, title)` used server-side on watch page.
FR2 Search is debounced, URL-driven (`?q=`).
FR3 Watch progress persisted (demo: localStorage; prod: DB).
FR4 Admin routes require `role=admin`.
FR5 All routes SSR/RSC with loading skeletons.

## Non-functional
- LCP < 2.5s on browse (images via next/image, priority hero).
- WCAG 2.1 AA. i18n-ready strings (central copy in `site.ts`).
- Security per SECURITY.md.

## Success metrics (for operators using the template)
Activation (first play within session), trial→paid conversion, 30-day retention.
