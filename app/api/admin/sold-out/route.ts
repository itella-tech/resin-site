import { NextResponse } from "next/server";
import { z } from "zod";
import { DATE_RE, getDB } from "@/lib/db";

export const runtime = "edge";

const schema = z.object({
  slot_id: z.string().min(1),
  date: z.string().regex(DATE_RE),
  sold_out: z.boolean(),
});

/** POST /api/admin/sold-out → 枠を売止にする／解除する */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "入力内容に誤りがあります" }, { status: 400 });
  const { slot_id, date, sold_out } = parsed.data;
  const db = getDB();
  if (sold_out) {
    await db
      .prepare("INSERT OR IGNORE INTO sold_out_settings (id, slot_id, date) VALUES (?, ?, ?)")
      .bind(crypto.randomUUID(), slot_id, date)
      .run();
  } else {
    await db.prepare("DELETE FROM sold_out_settings WHERE slot_id = ? AND date = ?").bind(slot_id, date).run();
  }
  return NextResponse.json({ ok: true });
}
