# Billing & Entitlements

Plans: `FREE < STANDARD < PREMIUM` (rank-ordered in `src/lib/plans.ts`).
`canWatch(user, title)` = `rank(user.plan) >= rank(title.minPlan)`; anonymous = FREE-only titles previewed, watch requires login.
Flow: Pricing → `POST /api/checkout` → Stripe Checkout → webhook updates `Subscription` → entitlement updates. Manage via Billing Portal.
Env: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_STANDARD`, `STRIPE_PRICE_PREMIUM`. Absent → demo mode (plan switch in-app).
Webhooks must verify signature and be idempotent (store event id).
