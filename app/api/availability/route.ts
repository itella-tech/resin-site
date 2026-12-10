import { NextResponse } from "next/server";
import { DATE_RE, getAvailability, getDB } from "@/lib/db";

export const runtime = "edge";

/** GET /api/availability?date=YYYY-MM-DD → その日の全時間枠と残り人数・売止 */
export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!DATE_RE.test(date)) {
    return NextResponse.json({ error: "date は YYYY-MM-DD で指定してください" }, { status: 400 });
  }
  const slots = await getAvailability(getDB(), date);
  return NextResponse.json(slots, { headers: { "Cache-Control": "no-store" } });
}
