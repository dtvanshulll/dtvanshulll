/** CENTRAL: the only data contract. UI/routes import `data` from "@/lib/data", never a concrete provider. */
import type { PlanId, Title, User } from "../types";

export interface DataProvider {
  listTitles(opts?: { includeUnpublished?: boolean }): Title[];
  getTitle(idOrSlug: string): Title | null;
  search(q: string, type?: "movie" | "series"): Title[];
  listGenres(): string[];
  getUser(id: string): User | null;
  findUserByEmail(email: string): User | null;
  createUser(input: { email: string; name: string }): User;
  setPlan(userId: string, plan: PlanId): User | null;
  getList(userId: string): string[];
  toggleList(userId: string, titleId: string): boolean;
  setPublished(titleId: string, published: boolean): Title | null;
  stats(): { subscribers: number; mrr: number; titles: number; published: number };
}
