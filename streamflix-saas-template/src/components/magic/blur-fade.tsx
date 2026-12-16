"use client";
import { motion } from "motion/react";
/** Magic UI-style BlurFade entrance. */
export function BlurFade({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay, duration: 0.4, ease: "easeOut" }}>{children}</motion.div>
  );
}
