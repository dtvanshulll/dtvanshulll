# API Contract

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/checkout | user | body `{plan}` → `{url}` Stripe Checkout (or demo URL) |
| POST | /api/portal | user | → `{url}` Billing Portal |
| POST | /api/webhooks/stripe | Stripe sig | handles `checkout.session.completed`, `customer.subscription.updated/deleted` |
| POST | /api/progress | user | `{titleId, seconds, duration}` save progress |
| GET | /api/search?q= | public | JSON search results |
| POST | /api/list | user | toggle My List `{titleId}` |
Errors: JSON `{error: string}` with 4xx/5xx. Server actions: `login`, `signup`, `logout` in `src/app/actions.ts`.
