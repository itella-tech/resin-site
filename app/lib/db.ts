import { getRequestContext } from "@cloudflare/next-on-pages";

/** Cloudflare D1（wrangler.toml の binding "DB"）。edge ランタイムのサーバー側でのみ使う */
export function getDB(): D1Database {
  const { DB } = getRequestContext().env;
  if (!DB) throw new Error("D1 binding DB is not configured");
  return DB;
}

export type SlotAvailability = {
  slot_id: string;
  start_time: string;
  end_time: string;
  capacity: number;
  date: string;
  is_sold_out: boolean;
  available_capacity: number;
};

/** 指定日の全時間枠と、売止・予約できる最大人数（貸切なので予約済みなら0） */
export async function getAvailability(db: D1Database, date: string): Promise<SlotAvailability[]> {
  const { results } = await db
    .prepare(
      `SELECT t.slot_id, t.start_time, t.end_time, t.capacity,
              EXISTS (SELECT 1 FROM sold_out_settings s WHERE s.slot_id = t.slot_id AND s.date = ?1) AS is_sold_out,
              -- 各枠は1組の貸切：予約が1件でも入れば残り0、なければ定員（最大人数）まで
              CASE WHEN EXISTS (SELECT 1 FROM reservations r
                                 WHERE r.slot_id = t.slot_id AND r.reservation_date = ?1
                                   AND r.cancelled_at IS NULL)
                   THEN 0 ELSE t.capacity END AS available_capacity
         FROM time_slots t
        ORDER BY t.start_time`
    )
    .bind(date)
    .all<Omit<SlotAvailability, "date" | "is_sold_out"> & { is_sold_out: number }>();
  return results.map((r) => ({ ...r, date, is_sold_out: r.is_sold_out === 1 }));
}

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export type NewReservation = {
  slot_id: string;
  menu_id: string;
  date: string;
  name: string;
  email: string;
  phone_number: string;
  number_of_people: number;
  notes?: string | null;
  source?: "web" | "phone" | "instagram" | "other";
};

export type CreateResult =
  | { ok: true; reservation_id: string }
  | { ok: false; status: 404 | 409; error: string };

/** 空きを確かめてから顧客と予約を保存する。各枠は1組の貸切 */
export async function createReservation(db: D1Database, input: NewReservation): Promise<CreateResult> {
  const menu = await db.prepare("SELECT menu_id FROM menu_items WHERE menu_id = ?").bind(input.menu_id).first();
  if (!menu) return { ok: false, status: 404, error: "メニューが見つかりません" };

  const slot = (await getAvailability(db, input.date)).find((s) => s.slot_id === input.slot_id);
  if (!slot) return { ok: false, status: 404, error: "予約枠が見つかりません" };
  if (slot.is_sold_out || slot.available_capacity === 0) {
    return { ok: false, status: 409, error: "この予約枠はすでに埋まっています" };
  }
  if (slot.available_capacity < input.number_of_people) {
    return { ok: false, status: 409, error: `この枠は${slot.available_capacity}名までです` };
  }

  const customerId = crypto.randomUUID();
  const reservationId = crypto.randomUUID();

  // 同時に申し込まれても2組目が入らないよう、INSERT の条件でもう一度確かめる
  const results = await db.batch([
    db
      .prepare("INSERT INTO customers (customer_id, name, email, phone_number) VALUES (?, ?, ?, ?)")
      .bind(customerId, input.name, input.email, input.phone_number),
    db
      .prepare(
        `INSERT INTO reservations
           (reservation_id, slot_id, menu_id, customer_id, reservation_date, number_of_people, notes, source)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
          WHERE NOT EXISTS (SELECT 1 FROM sold_out_settings WHERE slot_id = ?2 AND date = ?5)
            AND NOT EXISTS (SELECT 1 FROM reservations
                             WHERE slot_id = ?2 AND reservation_date = ?5 AND cancelled_at IS NULL)
            AND (SELECT capacity FROM time_slots WHERE slot_id = ?2) >= ?6`
      )
      .bind(
        reservationId,
        input.slot_id,
        input.menu_id,
        customerId,
        input.date,
        input.number_of_people,
        input.notes || null,
        input.source ?? "web"
      ),
  ]);

  if (results[1].meta.changes !== 1) {
    await db.prepare("DELETE FROM customers WHERE customer_id = ?").bind(customerId).run();
    return { ok: false, status: 409, error: "この予約枠はすでに埋まっています" };
  }
  return { ok: true, reservation_id: reservationId };
}
