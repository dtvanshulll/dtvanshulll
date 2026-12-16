import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
export const formatPrice = (n: number) => (n === 0 ? "Free" : `$${n.toFixed(2)}`);
export const formatRuntime = (m?: number) => (m ? `${Math.floor(m / 60)}h ${m % 60}m` : "");
