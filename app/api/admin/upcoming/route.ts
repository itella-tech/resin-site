import { NextResponse } from "next/server";
import { DATE_RE, getDB } from "@/lib/db";
import { RESERVATION_SELECT, type AdminReservation } from "@/lib/admin-queries";

export const runtime = "edge";

/** GET /api/admin/upcoming?from=YYYY-MM-DD → その日から60日分の予約 */
export async function GET(req: Request) {
  const from = new URL(req.url).searchParams.get("from") ?? "";
  if (!DATE_RE.test(from)) return NextResponse.json({ error: "日付が正しくありません" }, { status: 400 });
  const { results } = await getDB()
    .prepare(
      `${RESERVATION_SELECT} AND r.reservation_date BETWEEN ?1 AND date(?1, '+60 days')
       ORDER BY r.reservation_date, t.start_time`
    )
    .bind(from)
    .all<AdminReservation>();
  return NextResponse.json(results);
}
