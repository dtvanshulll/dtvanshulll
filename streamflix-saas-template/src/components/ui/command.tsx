"use client";
import { Command as C } from "cmdk";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
export const Command = ({ className, ...p }: React.ComponentProps<typeof C>) => <C className={cn("flex w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className)} {...p} />;
export const CommandInput = ({ className, ...p }: React.ComponentProps<typeof C.Input>) => (
  <div className="flex items-center border-b px-3"><Search className="mr-2 size-4 opacity-60" /><C.Input className={cn("flex h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground", className)} {...p} /></div>
);
export const CommandList = ({ className, ...p }: React.ComponentProps<typeof C.List>) => <C.List className={cn("max-h-80 overflow-auto p-1", className)} {...p} />;
export const CommandEmpty = (p: React.ComponentProps<typeof C.Empty>) => <C.Empty className="py-6 text-center text-sm text-muted-foreground" {...p} />;
export const CommandGroup = ({ className, ...p }: React.ComponentProps<typeof C.Group>) => <C.Group className={cn("[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground", className)} {...p} />;
export const CommandItem = ({ className, ...p }: React.ComponentProps<typeof C.Item>) => <C.Item className={cn("flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm data-[selected=true]:bg-secondary", className)} {...p} />;
