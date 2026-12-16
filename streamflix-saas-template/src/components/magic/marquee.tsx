import { cn } from "@/lib/utils";
/** Magic UI-style Marquee (CSS keyframes; see globals.css). */
export function Marquee({ children, reverse, className }: { children: React.ReactNode; reverse?: boolean; className?: string }) {
  return (
    <div className={cn("group flex overflow-hidden [--gap:1rem] gap-[var(--gap)]", className)}>
      {[0, 1].map((i) => (
        <div key={i} aria-hidden={i === 1} className="flex shrink-0 items-center gap-[var(--gap)] [animation:marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]" style={reverse ? { animationDirection: "reverse" } : undefined}>{children}</div>
      ))}
    </div>
  );
}
