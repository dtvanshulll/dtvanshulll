"use client";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Minimal shadcn-style Embla carousel used by ContentRail. */
export function Carousel({ className, children, label }: { className?: string; children: React.ReactNode; label: string }) {
  const [ref, api] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  return (
    <div className={cn("group/rail relative", className)} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={ref} className="overflow-hidden"><div className="flex gap-3">{children}</div></div>
      {(["prev", "next"] as const).map((d) => (
        <button key={d} aria-label={d === "prev" ? "Scroll left" : "Scroll right"} onClick={() => (d === "prev" ? api?.scrollPrev() : api?.scrollNext())}
          className={cn("absolute top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity hover:bg-background group-hover/rail:opacity-100 focus-visible:opacity-100 md:flex", d === "prev" ? "-left-3" : "-right-3")}>
          {d === "prev" ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
        </button>
      ))}
    </div>
  );
}
export const CarouselItem = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("min-w-0 shrink-0", className)} {...p} />;
