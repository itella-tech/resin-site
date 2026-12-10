import { NextResponse } from "next/server";
import { z } from "zod";
import { DATE_RE, createReservation, getDB } from "@/lib/db";

export const runtime = "edge";

const createSchema = z.object({
  slot_id: z.string().min(1),
  menu_id: z.string().min(1),
  date: z.string().regex(DATE_RE),
  name: z.string().trim().min(1).max(100),
  email: z.union([z.literal(""), z.string().trim().email().max(200)]).default(""),
  phone_number: z.string().trim().max(30).default(""),
  number_of_people: z.coerce.number().int().min(1).max(20),
  notes: z.string().max(1000).optional(),
  source: z.enum(["phone", "instagram", "other"]),
});

/** POST /api/admin/reservations → 電話・Instagram などで受けた予約をスタッフが登録 */
export async function POST(req: Request) {
  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "入力内容に誤りがあります" }, { status: 400 });
  const result = await createReservation(getDB(), parsed.data);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ reservation_id: result.reservation_id }, { status: 201 });
}

/** DELETE /api/admin/reservations?id=xxx → 予約をキャンセル（記録は残し、枠を空ける） */
export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id がありません" }, { status: 400 });
  const { meta } = await getDB()
    .prepare("UPDATE reservations SET cancelled_at = datetime('now') WHERE reservation_id = ? AND cancelled_at IS NULL")
    .bind(id)
    .run();
  if (meta.changes !== 1) return NextResponse.json({ error: "予約が見つかりません" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
