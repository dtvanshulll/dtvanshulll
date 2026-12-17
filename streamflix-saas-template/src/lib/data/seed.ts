import type { Title, User } from "../types";

/** Local generated art (src/app/art). Swap for real CDN URLs. */
const img = (seed: string, kind: "poster" | "backdrop") => `/art/${seed}~${kind}.svg`;

function t(p: Partial<Title> & Pick<Title, "id" | "name" | "genres">): Title {
  return {
    slug: p.id, type: "movie", year: 2024, rating: "PG-13", minutes: 110,
    synopsis: "A gripping story of ambition, loyalty and the cost of both. Placeholder synopsis — replace with your catalog.",
    cast: ["Alex Rivera", "Jordan Lee", "Sam Okafor"], minPlan: "free", published: true,
    poster: img(p.id, "poster"), backdrop: img(p.id, "backdrop"), ...p,
  };
}

const eps = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `e${i + 1}`, season: 1, number: i + 1, name: `Episode ${i + 1}`, minutes: 45 }));

export const TITLES: Title[] = [
  t({ id: "neon-horizon", name: "Neon Horizon", genres: ["Sci-Fi", "Thriller"], year: 2025, featured: true, minPlan: "standard", rating: "R", minutes: 128 }),
  t({ id: "the-last-lighthouse", name: "The Last Lighthouse", genres: ["Drama", "Mystery"], type: "series", episodes: eps(8), minutes: undefined, minPlan: "free" }),
  t({ id: "midnight-run", name: "Midnight Run 2049", genres: ["Action", "Sci-Fi"], minPlan: "premium", year: 2025 }),
  t({ id: "paper-hearts", name: "Paper Hearts", genres: ["Romance", "Drama"], minPlan: "free" }),
  t({ id: "ember-kingdom", name: "Ember Kingdom", genres: ["Fantasy", "Adventure"], type: "series", episodes: eps(10), minutes: undefined, minPlan: "standard", featured: true }),
  t({ id: "silent-orbit", name: "Silent Orbit", genres: ["Sci-Fi", "Drama"], minPlan: "standard" }),
  t({ id: "laugh-track", name: "Laugh Track", genres: ["Comedy"], type: "series", episodes: eps(12), minutes: undefined, rating: "TV-14" }),
  t({ id: "iron-tide", name: "Iron Tide", genres: ["Action", "War"], minPlan: "standard", rating: "R" }),
  t({ id: "garden-of-glass", name: "Garden of Glass", genres: ["Drama"], minPlan: "free" }),
  t({ id: "the-heist-club", name: "The Heist Club", genres: ["Crime", "Comedy"], minPlan: "free" }),
  t({ id: "wolves-of-winter", name: "Wolves of Winter", genres: ["Fantasy", "Action"], type: "series", episodes: eps(6), minutes: undefined, minPlan: "premium" }),
  t({ id: "dream-engine", name: "Dream Engine", genres: ["Sci-Fi", "Mystery"], minPlan: "standard", year: 2023 }),
  t({ id: "coastal-lines", name: "Coastal Lines", genres: ["Documentary"], minPlan: "free", rating: "PG" }),
  t({ id: "beneath-the-ice", name: "Beneath the Ice", genres: ["Documentary", "Adventure"], minPlan: "free", rating: "PG" }),
  t({ id: "velvet-night", name: "Velvet Night", genres: ["Crime", "Drama"], type: "series", episodes: eps(8), minutes: undefined, minPlan: "standard", rating: "TV-MA" }),
  t({ id: "draft-pick", name: "Draft Pick", genres: ["Comedy", "Drama"], minPlan: "free", published: false }),
];

export const USERS: User[] = [
  { id: "u-demo", email: "demo@streamflix.dev", name: "Demo Viewer", role: "user", plan: "standard" },
  { id: "u-admin", email: "admin@streamflix.dev", name: "Demo Admin", role: "admin", plan: "premium" },
];
