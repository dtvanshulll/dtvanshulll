# Deployment

**Vercel:** import repo (root dir `streamflix-saas-template`), set env vars from `.env.example`, deploy.
**Docker:** `docker compose up` (app + Postgres). `Dockerfile` is multi-stage, `output: "standalone"`.
**Env:** see `.env.example`. **Domains/CDN:** put video behind CDN; images via `next/image` remote patterns.
**Checklist:** swap demo auth, set `AUTH_SECRET`, Stripe live keys, webhook endpoint, DB migrate, `DATA_PROVIDER=prisma`.
