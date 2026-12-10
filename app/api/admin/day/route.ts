import { NextResponse } from "next/server";
import { DATE_RE, getAvailability, getDB } from "@/lib/db";
import { RESERVATION_SELECT, type AdminReservation } from "@/lib/admin-queries";

export const runtime = "edge";

/** GET /api/admin/day?date=YYYY-MM-DD → その日の枠ごとの状態と予約内容 */
export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!DATE_RE.test(date)) return NextResponse.json({ error: "日付が正しくありません" }, { status: 400 });

  const db = getDB();
  const [slots, { results: reservations }] = await Promise.all([
    getAvailability(db, date),
    db.prepare(`${RESERVATION_SELECT} AND r.reservation_date = ? ORDER BY t.start_time`).bind(date).all<AdminReservation>(),
  ]);

  return NextResponse.json({
    date,
    slots: slots.map((s) => ({
      ...s,
      reservations: reservations.filter((r) => r.slot_id === s.slot_id),
    })),
  });
}
