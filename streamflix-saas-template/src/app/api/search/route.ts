import { NextResponse } from "next/server";
import { data } from "@/lib/data";
export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  return NextResponse.json({ results: data.search(q.slice(0, 100)).map((t) => ({ id: t.id, name: t.name, type: t.type })) });
}
