import type { DailyTimeSlot, MenuItem } from "@/types/reservation";

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "通信に失敗しました");
  }
  return res.json() as Promise<T>;
}

export const fetchMenuItems = () => getJSON<MenuItem[]>("/api/menu");
export const fetchMenuItem = (id: string) => getJSON<MenuItem>(`/api/menu?id=${encodeURIComponent(id)}`);
export const fetchAvailability = (date: string) =>
  getJSON<DailyTimeSlot[]>(`/api/availability?date=${encodeURIComponent(date)}`);

export type CreateReservationInput = {
  slot_id: string;
  menu_id: string;
  date: string;
  name: string;
  email: string;
  phone_number: string;
  number_of_people: number;
  notes?: string;
};

export async function createReservation(input: CreateReservationInput) {
  const res = await fetch("/api/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const body = (await res.json().catch(() => null)) as { error?: string; reservation_id?: string } | null;
  if (!res.ok) throw new Error(body?.error ?? "予約の保存に失敗しました");
  return body!;
}
