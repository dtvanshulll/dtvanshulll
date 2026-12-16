import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, Play, Plus, Check } from "lucide-react";
import { data } from "@/lib/data";
import { getSessionUser } from "@/lib/auth";
import { canWatch } from "@/lib/access";
import { formatRuntime } from "@/lib/utils";
import { toggleMyList } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentRail } from "@/components/content-rail";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const t = data.getTitle((await params).id);
  return { title: t?.name ?? "Not found" };
}

export default async function TitlePage({ params }: { params: Promise<{ id: string }> }) {
  const t = data.getTitle((await params).id);
  if (!t || !t.published) notFound();
  const user = await getSessionUser();
  const allowed = canWatch(user, t);
  const inList = user ? data.getList(user.id).includes(t.id) : false;
  const related = data.listTitles().filter((x) => x.id !== t.id && x.genres.some((g) => t.genres.includes(g)));
  return (
    <div>
      <div className="relative h-[50vh] min-h-[320px]"><Image src={t.backdrop} alt="" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" /></div>
      <div className="relative mx-auto -mt-40 max-w-[1536px] space-y-10 px-4 md:px-8 lg:px-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold md:text-5xl">{t.name}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><span>{t.year}</span><Badge variant="outline">{t.rating}</Badge>
            <span>{t.type === "movie" ? formatRuntime(t.minutes) : `${t.episodes?.length} episodes`}</span>{t.genres.map((g) => <Badge key={g}>{g}</Badge>)}</div>
          <p className="max-w-2xl text-muted-foreground">{t.synopsis}</p>
          <div className="flex gap-3">
            {allowed ? <Button size="lg" asChild><Link href={`/watch/${t.slug}`}><Play className="fill-current" />Play</Link></Button>
              : <Button size="lg" asChild><Link href={user ? "/pricing" : "/login"}><Lock />{user ? `Upgrade to ${t.minPlan}` : "Sign in to watch"}</Link></Button>}
            {user && <form action={toggleMyList}><input type="hidden" name="titleId" value={t.id} /><Button size="lg" variant="secondary">{inList ? <Check /> : <Plus />}My List</Button></form>}
          </div>
        </div>
        <Tabs defaultValue={t.type === "series" ? "episodes" : "details"}>
          <TabsList>{t.type === "series" && <TabsTrigger value="episodes">Episodes</TabsTrigger>}<TabsTrigger value="details">Details</TabsTrigger></TabsList>
          {t.type === "series" && <TabsContent value="episodes"><ul className="divide-y rounded-lg border">{t.episodes?.map((e) => <li key={e.id} className="flex justify-between p-4 text-sm"><span>{e.number}. {e.name}</span><span className="text-muted-foreground">{e.minutes}m</span></li>)}</ul></TabsContent>}
          <TabsContent value="details"><p className="text-sm text-muted-foreground">Cast: {t.cast.join(", ")}</p></TabsContent>
        </Tabs>
        <ContentRail heading="More like this" titles={related} />
      </div>
    </div>
  );
}
