"use client";
import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;
export const SheetTitle = ({ className, ...p }: React.ComponentProps<typeof D.Title>) => <D.Title className={cn("text-lg font-semibold", className)} {...p} />;
export const SheetContent = ({ className, children, side = "left", ...p }: React.ComponentProps<typeof D.Content> & { side?: "left" | "right" }) => (
  <D.Portal>
    <D.Overlay className="fixed inset-0 z-50 bg-black/70" />
    <D.Content aria-describedby={undefined} className={cn("fixed inset-y-0 z-50 w-72 border-border bg-card p-6 shadow-xl", side === "left" ? "left-0 border-r" : "right-0 border-l", className)} {...p}>
      {children}
      <D.Close className="absolute right-4 top-4 opacity-70 hover:opacity-100" aria-label="Close"><X className="size-4" /></D.Close>
    </D.Content>
  </D.Portal>
);
