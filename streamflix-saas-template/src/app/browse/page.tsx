import type { Metadata } from "next";
import { data } from "@/lib/data";
import { HeroBillboard } from "@/components/hero-billboard";
import { ContentRail } from "@/components/content-rail";
export const metadata: Metadata = { title: "Browse" };

export default function Browse() {
  const all = data.listTitles();
  const hero = all.find((t) => t.featured) ?? all[0];
  return (
    <>
      {hero && <HeroBillboard title={hero} />}
      <div className="mx-auto -mt-10 max-w-[1536px] space-y-10 px-4 md:px-8 lg:px-12">
        <ContentRail heading="Trending now" titles={all.slice(0, 10)} />
        <ContentRail heading="Series" titles={all.filter((t) => t.type === "series")} />
        <ContentRail heading="Movies" titles={all.filter((t) => t.type === "movie")} />
        {data.listGenres().slice(0, 4).map((g) => <ContentRail key={g} heading={g} titles={all.filter((t) => t.genres.includes(g))} />)}
      </div>
    </>
  );
}
