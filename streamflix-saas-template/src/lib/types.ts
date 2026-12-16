export type PlanId = "free" | "standard" | "premium";
export type Role = "user" | "admin";
export type TitleType = "movie" | "series";

export interface User { id: string; email: string; name: string; role: Role; plan: PlanId }
export interface Episode { id: string; season: number; number: number; name: string; minutes: number }
export interface Title {
  id: string; slug: string; name: string; type: TitleType; year: number; rating: string;
  minutes?: number; synopsis: string; genres: string[]; cast: string[];
  poster: string; backdrop: string; minPlan: PlanId; featured?: boolean; published: boolean;
  episodes?: Episode[];
}
