"use client";
import * as A from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";
export const Avatar = ({ className, ...p }: React.ComponentProps<typeof A.Root>) => <A.Root className={cn("relative flex size-9 shrink-0 overflow-hidden rounded-full", className)} {...p} />;
export const AvatarImage = (p: React.ComponentProps<typeof A.Image>) => <A.Image className="aspect-square size-full" {...p} />;
export const AvatarFallback = ({ className, ...p }: React.ComponentProps<typeof A.Fallback>) => <A.Fallback className={cn("flex size-full items-center justify-center bg-muted text-sm", className)} {...p} />;
