import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";

export const runtime = "edge";

/** GET /api/menu            → 全メニュー（価格順）
 *  GET /api/menu?id=xxx     → 1件 */
export async function GET(req: Request) {
  const db = getDB();
  const id = new URL(req.url).searchParams.get("id");
  if (id) {
    const item = await db.prepare("SELECT * FROM menu_items WHERE menu_id = ?").bind(id).first();
    if (!item) return NextResponse.json({ error: "メニューが見つかりません" }, { status: 404 });
    return NextResponse.json(item);
  }
  const { results } = await db.prepare("SELECT * FROM menu_items ORDER BY price").all();
  return NextResponse.json(results);
}
