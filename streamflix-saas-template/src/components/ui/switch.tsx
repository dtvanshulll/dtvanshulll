"use client";
import * as S from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";
export const Switch = ({ className, ...p }: React.ComponentProps<typeof S.Root>) => (
  <S.Root className={cn("peer inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-muted transition-colors data-[state=checked]:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...p}>
    <S.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white transition-transform data-[state=checked]:translate-x-[22px]" />
  </S.Root>
);
