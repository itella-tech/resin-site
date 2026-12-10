"use client"

import { useState, useEffect } from "react"
import { format, addDays } from "date-fns"
import { ja } from "date-fns/locale"
import { fetchAvailability } from "@/lib/booking-api"
import type { DailyTimeSlot } from "@/types/reservation"

type AvailabilityStatus = {
  isAvailable: boolean;
  message: string;
}

const toHM = (t: string) => {
  const [h, m] = t.split(":").map(Number)
  return { h, m, label: `${h}:${String(m).padStart(2, "0")}` }
}

const open = (slots: DailyTimeSlot[]) =>
  slots
    .filter((s) => !s.is_sold_out && s.available_capacity > 0)
    .sort((a, b) => a.start_time.localeCompare(b.start_time))

export function AvailabilityBadge() {
  const [status, setStatus] = useState<AvailabilityStatus | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAvailability = async () => {
      try {
        const now = new Date()
        const hour = now.getHours()
        const minutes = now.getMinutes()
        const isBusinessHours = hour >= 10 && hour < 18

        // 0時〜18時は本日の空きを確認（営業中は現在時刻より後の枠だけ）
        if (hour < 18) {
          const today = open(await fetchAvailability(format(now, "yyyy-MM-dd")))
          const candidates = isBusinessHours
            ? today.filter((s) => {
                const { h, m } = toHM(s.start_time)
                return h > hour || (h === hour && m > minutes)
              })
            : today
          if (candidates.length > 0) {
            setStatus({
              isAvailable: true,
              message: isBusinessHours ? "今空いてます！" : `本日${toHM(candidates[0].start_time).label}から空いてます！`,
            })
            return
          }
        }

        // 本日に空きがない／18時以降は明日を確認
        const tomorrow = addDays(now, 1)
        const next = open(await fetchAvailability(format(tomorrow, "yyyy-MM-dd")))
        if (next.length > 0) {
          setStatus({
            isAvailable: true,
            message: `明日（${format(tomorrow, "M月d日(E)", { locale: ja })}）${toHM(next[0].start_time).label}から空いてます！`,
          })
        } else {
          setStatus(null)
        }
      } catch (error) {
        console.error("空き状況の確認に失敗しました", error)
        setStatus(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkAvailability()
  }, [])

  if (isLoading) {
    return null // ローディング中は何も表示しない
  }

  if (!status) {
    return null // 空きがない場合は何も表示しない
  }

  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-sea-deep ring-1 ring-sea/20">
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea/60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sea" />
      </span>
      {status.message}
    </p>
  )
}
