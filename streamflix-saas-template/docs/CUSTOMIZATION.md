# Customization
1. Name/copy/nav: `src/config/site.ts`.
2. Colors/radius: CSS variables in `src/app/globals.css`.
3. Plans & prices: `src/lib/plans.ts` (+ Stripe price IDs).
4. Catalog: edit `src/lib/data/seed.ts` or implement `PrismaProvider`.
5. Add a component: follow shadcn pattern in `src/components/ui`, document in DESIGN.md.
