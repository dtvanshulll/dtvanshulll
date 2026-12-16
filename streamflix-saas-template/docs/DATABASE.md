# Database

PostgreSQL via Prisma. Schema: `prisma/schema.prisma`.

```
User ─┬─< Subscription >─ Plan(enum)
      ├─< WatchProgress >─ Title / Episode
      └─< ListItem >─ Title
Title ─┬─< Episode
       ├─< TitleGenre >─ Genre
       └─< VideoAsset
```
Notes: `Title.type` MOVIE|SERIES; `Title.minPlan` gates access; `VideoAsset.playbackId` for Mux/HLS; indexes on `Title(slug)`, `Title(published, createdAt)`, `WatchProgress(userId, updatedAt)`.
Migrations: `npx prisma migrate dev`. Seed: `npm run db:seed`.
