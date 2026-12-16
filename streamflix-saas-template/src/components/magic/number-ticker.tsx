"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
/** Magic UI-style animated counter. */
export function NumberTicker({ value, prefix = "", decimals = 0 }: { value: number; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => (el.textContent = prefix + v.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })) });
    return () => c.stop();
  }, [inView, value, prefix, decimals]);
  return <span ref={ref}>{prefix}{value.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
}
