import * as React from "react";
import { cn } from "@/lib/utils";
type D = React.HTMLAttributes<HTMLDivElement>;
export const Card = ({ className, ...p }: D) => <div className={cn("rounded-lg border bg-card text-card-foreground", className)} {...p} />;
export const CardHeader = ({ className, ...p }: D) => <div className={cn("flex flex-col gap-1.5 p-6", className)} {...p} />;
export const CardTitle = ({ className, ...p }: D) => <h3 className={cn("text-lg font-semibold leading-none", className)} {...p} />;
export const CardDescription = ({ className, ...p }: D) => <p className={cn("text-sm text-muted-foreground", className)} {...p} />;
export const CardContent = ({ className, ...p }: D) => <div className={cn("p-6 pt-0", className)} {...p} />;
export const CardFooter = ({ className, ...p }: D) => <div className={cn("flex items-center p-6 pt-0", className)} {...p} />;
