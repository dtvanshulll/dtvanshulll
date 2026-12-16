# Security

- **Demo auth is INSECURE** (plain cookie). Replace with Auth.js (ADR-0003) before launch.
- Authz enforced server-side (`requireUser`, `requireAdmin`, `canWatch`); never trust client.
- Stripe webhook signature verification; secrets only in env.
- Signed, short-lived playback URLs for premium; hotlink protection on CDN.
- Headers set in `next.config.ts` (X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).
- Validate inputs with zod; rate-limit auth & search (add Upstash/edge limiter).
- Passwords (prod): argon2/bcrypt via Auth.js adapter; email verification; CSRF handled by Auth.js.
- Privacy: minimal PII, GDPR export/delete endpoints on roadmap; cookie consent if analytics added.
- Content: DMCA/takedown process, age ratings displayed.
