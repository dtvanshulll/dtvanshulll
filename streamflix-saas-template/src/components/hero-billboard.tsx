import Image from "next/image";
import Link from "next/link";
import { Info, Play } from "lucide-react";
import type { Title } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatRuntime } from "@/lib/utils";

export function HeroBillboard({ title }: { title: Title }) {
  return (
    <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
      <Image src={title.backdrop} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      <div className="relative mx-auto flex h-full max-w-[1536px] flex-col justify-end gap-4 px-4 pb-16 md:px-8 lg:px-12">
        <Badge variant="accent" className="w-fit">Featured</Badge>
        <h1 className="max-w-2xl text-4xl font-bold md:text-6xl">{title.name}</h1>
        <p className="text-sm text-muted-foreground">{title.year} · {title.rating} · {title.type === "movie" ? formatRuntime(title.minutes) : `${title.episodes?.length ?? 0} episodes`} · {title.genres.join(", ")}</p>
        <p className="line-clamp-3 max-w-xl text-muted-foreground">{title.synopsis}</p>
        <div className="flex gap-3">
          <Button size="lg" asChild><Link href={`/watch/${title.slug}`}><Play className="fill-current" />Play</Link></Button>
          <Button size="lg" variant="secondary" asChild><Link href={`/title/${title.slug}`}><Info />More info</Link></Button>
        </div>
      </div>
    </section>
  );
}
