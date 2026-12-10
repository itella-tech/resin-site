export type AdminReservation = {
  reservation_id: string;
  slot_id: string;
  reservation_date: string;
  start_time: string;
  end_time: string;
  menu_id: string;
  menu_name: string;
  number_of_people: number;
  notes: string | null;
  source: string;
  created_at: string;
  name: string;
  email: string;
  phone_number: string;
};

export const RESERVATION_SELECT = `
  SELECT r.reservation_id, r.slot_id, r.reservation_date, t.start_time, t.end_time,
         r.menu_id, m.name AS menu_name, r.number_of_people, r.notes, r.source, r.created_at,
         c.name, c.email, c.phone_number
    FROM reservations r
    JOIN time_slots t ON t.slot_id = r.slot_id
    JOIN menu_items m ON m.menu_id = r.menu_id
    JOIN customers c ON c.customer_id = r.customer_id
   WHERE r.cancelled_at IS NULL`;
