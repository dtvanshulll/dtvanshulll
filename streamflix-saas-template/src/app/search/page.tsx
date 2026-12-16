import type { Metadata } from "next";
import { data } from "@/lib/data";
import { SearchBar } from "@/components/search-bar";
import { TitleCard } from "@/components/title-card";
export const metadata: Metadata = { title: "Search" };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").slice(0, 100);
  const results = data.search(q);
  return (
    <div className="mx-auto max-w-[1536px] space-y-6 px-4 py-10 md:px-8 lg:px-12">
      <SearchBar initial={q} />
      <p className="text-sm text-muted-foreground">{results.length} result{results.length === 1 ? "" : "s"}{q && ` for “${q}”`}</p>
      {results.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">{results.map((t) => <TitleCard key={t.id} title={t} />)}</div>
        : <p className="py-16 text-center text-muted-foreground">Nothing found. Try another title or genre.</p>}
    </div>
  );
}
