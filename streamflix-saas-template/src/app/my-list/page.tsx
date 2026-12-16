import { data } from "@/lib/data";
import { requireUser } from "@/lib/access";
import { TitleCard } from "@/components/title-card";
export const metadata = { title: "My List" };
export default async function MyList() {
  const u = await requireUser();
  const titles = data.getList(u.id).map((id) => data.getTitle(id)).filter((t) => !!t && t.published);
  return (
    <div className="mx-auto max-w-[1536px] space-y-6 px-4 py-10 md:px-8 lg:px-12">
      <h1 className="text-3xl font-bold">My List</h1>
      {titles.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">{titles.map((t) => <TitleCard key={t!.id} title={t!} />)}</div>
        : <p className="text-muted-foreground">Nothing here yet. Add titles from their detail page.</p>}
    </div>
  );
}
