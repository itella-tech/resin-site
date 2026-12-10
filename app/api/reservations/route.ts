import { NextResponse } from "next/server";
import { z } from "zod";
import { DATE_RE, createReservation, getDB } from "@/lib/db";

export const runtime = "edge";

const schema = z.object({
  slot_id: z.string().min(1),
  menu_id: z.string().min(1),
  date: z.string().regex(DATE_RE),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  phone_number: z.string().trim().min(1).max(30),
  number_of_people: z.coerce.number().int().min(1).max(20),
  notes: z.string().max(1000).optional(),
});

/** POST /api/reservations → お客様がサイトから予約する */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "入力内容に誤りがあります" }, { status: 400 });
  }
  const result = await createReservation(getDB(), { ...parsed.data, source: "web" });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ reservation_id: result.reservation_id }, { status: 201 });
}
