-- 初期データ。旧 Supabase の値が分かったら書き換えてから本番に流す。
INSERT OR REPLACE INTO menu_items (menu_id, name, description, price, duration, image_url) VALUES
  ('simple-resin', 'シンプルレジンアート', '石垣島の海をイメージしたレジンアートで、世界に一つだけのアートボードを作ります。', 5000, 90, '/ocean_board.webp'),
  ('photo-resin',  'フォトレジンアート',   '思い出の写真をレジンアートに閉じ込めて、特別な作品を作ります。スマホの写真も使えます。', 7500, 120, '/photo_board_1.webp');

-- 予約枠：1日3枠、各枠は1組の貸切（最大4名）
DELETE FROM time_slots WHERE slot_id NOT IN ('slot-1000', 'slot-1300', 'slot-1500');
INSERT OR REPLACE INTO time_slots (slot_id, start_time, end_time, capacity) VALUES
  ('slot-1000', '10:00:00', '12:00:00', 4),
  ('slot-1300', '13:00:00', '15:00:00', 4),
  ('slot-1500', '15:00:00', '17:00:00', 4);
