import { notFound, redirect } from "next/navigation";
import { data } from "@/lib/data";
import { canWatch, requireUser } from "@/lib/access";
import { playbackUrl } from "@/lib/integrations/video";
import { VideoPlayer } from "@/components/video-player";

export default async function Watch({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const t = data.getTitle(id);
  if (!t || !t.published) notFound();
  if (!canWatch(user, t)) redirect("/pricing"); // server-side entitlement gate
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-4 py-8">
      <VideoPlayer src={playbackUrl(t)} poster={t.backdrop} titleId={t.id} />
      <h1 className="text-2xl font-bold">{t.name}</h1>
      <p className="text-muted-foreground">{t.synopsis}</p>
    </div>
  );
}
