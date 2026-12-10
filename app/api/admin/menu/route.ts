import { NextResponse } from "next/server";
import { z } from "zod";
import { getDB } from "@/lib/db";

export const runtime = "edge";

const schema = z.object({
  menu_id: z.string().min(1),
  name: z.string().trim().min(1).max(100),
  description: z.string().max(2000),
  price: z.coerce.number().int().min(0).max(1_000_000),
  duration: z.coerce.number().int().min(10).max(600),
});

/** GET /api/admin/menu → メニュー一覧 */
export async function GET() {
  const { results } = await getDB().prepare("SELECT * FROM menu_items ORDER BY price").all();
  return NextResponse.json(results);
}

/** PATCH /api/admin/menu → 名前・説明・料金・所要時間を変更 */
export async function PATCH(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "入力内容に誤りがあります" }, { status: 400 });
  const m = parsed.data;
  const { meta } = await getDB()
    .prepare("UPDATE menu_items SET name = ?, description = ?, price = ?, duration = ? WHERE menu_id = ?")
    .bind(m.name, m.description, m.price, m.duration, m.menu_id)
    .run();
  if (meta.changes !== 1) return NextResponse.json({ error: "メニューが見つかりません" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
