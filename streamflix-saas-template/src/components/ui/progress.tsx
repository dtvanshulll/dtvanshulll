"use client";
import * as P from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";
export const Progress = ({ className, value, ...p }: React.ComponentProps<typeof P.Root>) => (
  <P.Root className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-muted", className)} value={value} {...p}>
    <P.Indicator className="h-full bg-primary transition-all" style={{ width: `${value ?? 0}%` }} />
  </P.Root>
);
