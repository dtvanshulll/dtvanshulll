"use client";
import * as T from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";
export const TooltipProvider = T.Provider;
export const Tooltip = T.Root;
export const TooltipTrigger = T.Trigger;
export const TooltipContent = ({ className, sideOffset = 4, ...p }: React.ComponentProps<typeof T.Content>) => (
  <T.Portal><T.Content sideOffset={sideOffset} className={cn("z-50 rounded-md bg-popover px-3 py-1.5 text-xs text-popover-foreground border shadow", className)} {...p} /></T.Portal>
);
