import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";

const body = z.object({ titleId: z.string(), seconds: z.number().int().min(0), duration: z.number().int().min(1) });
// Demo: validated + acknowledged only. Prod: upsert WatchProgress (docs/DATABASE.md).
export async function POST(req: Request) {
  if (!(await getSessionUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const p = body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  return NextResponse.json({ ok: true });
}
