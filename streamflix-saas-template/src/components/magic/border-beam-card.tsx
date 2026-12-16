import { cn } from "@/lib/utils";
/** Magic UI-style highlighted card wrapper (gradient border) for the recommended plan. */
export function GlowCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-lg bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--accent)))] p-px", className)}><div className="h-full rounded-[calc(var(--radius)-1px)] bg-card">{children}</div></div>;
}
