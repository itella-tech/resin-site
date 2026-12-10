"use client"

import { ReservationSection } from "./ReservationSection"

/** 予約パネル。defaultMenuId を渡すとそのプランを選んだ状態で開く */
export function BookingContainer({ defaultMenuId }: { defaultMenuId?: string }) {
  return <ReservationSection defaultMenuId={defaultMenuId} />
}
