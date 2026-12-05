import { NextResponse } from "next/server";

/* GET /api/health: for uptime checks. Returns { ok: true } and no data (SECURITY-PROMPT §3). */
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ ok: true });
}
