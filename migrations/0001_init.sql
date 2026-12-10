-- れじこら工房 予約データベース（Cloudflare D1）
-- 旧 Supabase の表構成をそのまま移したもの。ID は文字列（UUID）。

CREATE TABLE IF NOT EXISTS menu_items (
  menu_id     TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price       INTEGER NOT NULL,
  duration    INTEGER NOT NULL,            -- 所要時間（分）
  image_url   TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS time_slots (
  slot_id    TEXT PRIMARY KEY,
  start_time TEXT NOT NULL,                -- 'HH:MM:SS'
  end_time   TEXT NOT NULL,
  capacity   INTEGER NOT NULL
);

-- 特定の日の特定の枠を売止にする
CREATE TABLE IF NOT EXISTS sold_out_settings (
  id         TEXT PRIMARY KEY,
  slot_id    TEXT NOT NULL REFERENCES time_slots(slot_id),
  date       TEXT NOT NULL,                -- 'YYYY-MM-DD'
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (slot_id, date)
);

CREATE TABLE IF NOT EXISTS customers (
  customer_id  TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reservations (
  reservation_id   TEXT PRIMARY KEY,
  slot_id          TEXT NOT NULL REFERENCES time_slots(slot_id),
  menu_id          TEXT NOT NULL REFERENCES menu_items(menu_id),
  customer_id      TEXT NOT NULL REFERENCES customers(customer_id),
  reservation_date TEXT NOT NULL,          -- 'YYYY-MM-DD'
  number_of_people INTEGER NOT NULL CHECK (number_of_people > 0),
  notes            TEXT,
  source           TEXT NOT NULL DEFAULT 'web',   -- web / phone / instagram / other
  cancelled_at     TEXT,                          -- キャンセル日時（NULL なら有効な予約）
  created_at       TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations (reservation_date, slot_id);
CREATE INDEX IF NOT EXISTS idx_sold_out_date ON sold_out_settings (date);
