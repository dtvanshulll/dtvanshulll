import type { DataProvider } from "./provider";
import { TITLES, USERS } from "./seed";
import { PLANS } from "../plans";

/** In-memory provider. State resets on server restart. Use for demos/tests only. */
export function createDemoProvider(): DataProvider {
  const titles = TITLES.map((x) => ({ ...x }));
  const users = USERS.map((x) => ({ ...x }));
  const lists = new Map<string, Set<string>>();

  return {
    listTitles: (o) => titles.filter((x) => o?.includeUnpublished || x.published),
    getTitle: (k) => titles.find((x) => x.id === k || x.slug === k) ?? null,
    search(q, type) {
      const n = q.trim().toLowerCase();
      return titles.filter(
        (x) => x.published && (!type || x.type === type) &&
          (!n || x.name.toLowerCase().includes(n) || x.genres.some((g) => g.toLowerCase().includes(n))),
      );
    },
    listGenres: () => [...new Set(titles.filter((x) => x.published).flatMap((x) => x.genres))].sort(),
    getUser: (id) => users.find((u) => u.id === id) ?? null,
    findUserByEmail: (e) => users.find((u) => u.email === e.toLowerCase()) ?? null,
    createUser({ email, name }) {
      const u = { id: `u-${users.length + 1}-${Date.now().toString(36)}`, email: email.toLowerCase(), name, role: "user" as const, plan: "free" as const };
      users.push(u);
      return u;
    },
    setPlan(id, plan) {
      const u = users.find((x) => x.id === id);
      if (u) u.plan = plan;
      return u ?? null;
    },
    getList: (id) => [...(lists.get(id) ?? [])],
    toggleList(id, titleId) {
      const s = lists.get(id) ?? new Set<string>();
      const added = !s.delete(titleId);
      if (added) s.add(titleId);
      lists.set(id, s);
      return added;
    },
    setPublished(id, published) {
      const x = titles.find((y) => y.id === id);
      if (x) x.published = published;
      return x ?? null;
    },
    stats() {
      const paid = users.filter((u) => u.plan !== "free");
      return {
        subscribers: paid.length,
        mrr: paid.reduce((s, u) => s + PLANS[u.plan].price, 0),
        titles: titles.length,
        published: titles.filter((x) => x.published).length,
      };
    },
  };
}
