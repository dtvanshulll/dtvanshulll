"use client";
import * as S from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
export const Select = S.Root;
export const SelectValue = S.Value;
export const SelectTrigger = ({ className, children, ...p }: React.ComponentProps<typeof S.Trigger>) => (
  <S.Trigger className={cn("flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...p}>
    {children}<S.Icon><ChevronDown className="size-4 opacity-60" /></S.Icon>
  </S.Trigger>
);
export const SelectContent = ({ className, children, ...p }: React.ComponentProps<typeof S.Content>) => (
  <S.Portal><S.Content position="popper" sideOffset={4} className={cn("z-50 min-w-32 rounded-md border bg-popover p-1 shadow-lg", className)} {...p}><S.Viewport>{children}</S.Viewport></S.Content></S.Portal>
);
export const SelectItem = ({ className, children, ...p }: React.ComponentProps<typeof S.Item>) => (
  <S.Item className={cn("relative flex cursor-pointer items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-secondary", className)} {...p}>
    <span className="absolute left-2"><S.ItemIndicator><Check className="size-4" /></S.ItemIndicator></span>
    <S.ItemText>{children}</S.ItemText>
  </S.Item>
);
