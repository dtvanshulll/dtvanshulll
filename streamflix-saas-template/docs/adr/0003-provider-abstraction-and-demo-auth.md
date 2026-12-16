# ADR-0003: Data provider abstraction + demo auth
Status: Accepted. A `DataProvider` interface lets the template run with zero services (demo) and swap to Prisma/Postgres. Demo auth cookie is intentionally insecure and must be replaced by Auth.js (M10).
