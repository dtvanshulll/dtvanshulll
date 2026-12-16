import type { Title } from "@/lib/types";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import { TitleCard } from "./title-card";

export function ContentRail({ heading, titles }: { heading: string; titles: Title[] }) {
  if (!titles.length) return null;
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{heading}</h2>
      <Carousel label={heading}>
        {titles.map((t) => <CarouselItem key={t.id} className="basis-[40%] sm:basis-1/4 lg:basis-1/6"><TitleCard title={t} /></CarouselItem>)}
      </Carousel>
    </section>
  );
}
