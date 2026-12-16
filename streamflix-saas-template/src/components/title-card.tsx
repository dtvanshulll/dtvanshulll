import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import type { Title } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function TitleCard({ title, locked }: { title: Title; locked?: boolean }) {
  return (
    <Link href={`/title/${title.slug}`} className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted transition duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-primary motion-reduce:transform-none">
        <Image src={title.poster} alt={`${title.name} poster`} fill sizes="(max-width:768px) 40vw, 200px" className="object-cover" />
        {title.minPlan !== "free" && <Badge variant="accent" className="absolute left-2 top-2 capitalize">{title.minPlan}</Badge>}
        {locked && <div className="absolute inset-0 flex items-center justify-center bg-black/50"><Lock className="size-6" aria-label="Locked" /></div>}
      </div>
      <p className="mt-2 truncate text-sm font-medium">{title.name}</p>
      <p className="text-xs text-muted-foreground">{title.year} · {title.genres[0]}</p>
    </Link>
  );
}
