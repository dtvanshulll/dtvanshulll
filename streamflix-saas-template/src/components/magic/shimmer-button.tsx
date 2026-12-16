import { cn } from "@/lib/utils";
/** Magic UI-style shimmer CTA. */
export function ShimmerButton({ className, children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn("relative inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,hsl(var(--primary)),45%,hsl(var(--accent)),55%,hsl(var(--primary)))] bg-[length:200%_100%] px-8 font-medium text-primary-foreground [animation:shimmer_6s_ease-in-out_infinite] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...p}>{children}</button>
  );
}
