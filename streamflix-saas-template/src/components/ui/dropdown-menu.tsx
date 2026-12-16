"use client";
import * as D from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";
export const DropdownMenu = D.Root;
export const DropdownMenuTrigger = D.Trigger;
export const DropdownMenuContent = ({ className, sideOffset = 6, ...p }: React.ComponentProps<typeof D.Content>) => (
  <D.Portal><D.Content sideOffset={sideOffset} className={cn("z-50 min-w-44 rounded-md border bg-popover p-1 text-popover-foreground shadow-lg", className)} {...p} /></D.Portal>
);
export const DropdownMenuItem = ({ className, ...p }: React.ComponentProps<typeof D.Item>) => <D.Item className={cn("flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-secondary", className)} {...p} />;
export const DropdownMenuLabel = ({ className, ...p }: React.ComponentProps<typeof D.Label>) => <D.Label className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)} {...p} />;
export const DropdownMenuSeparator = (p: React.ComponentProps<typeof D.Separator>) => <D.Separator className="-mx-1 my-1 h-px bg-border" {...p} />;
