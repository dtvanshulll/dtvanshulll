"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";

/** URL-driven, debounced search input (?q=). */
export function SearchBar({ initial = "" }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  const router = useRouter();
  useEffect(() => {
    if (q === initial) return;
    const id = setTimeout(() => router.replace(q ? `/search?q=${encodeURIComponent(q)}` : "/search"), 250);
    return () => clearTimeout(id);
  }, [q, initial, router]);
  return (
    <div className="relative max-w-xl"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Titles, genres…" aria-label="Search titles" className="pl-9" /></div>
  );
}
