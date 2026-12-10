"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import Image from "next/image"
import { ReservationForm } from "@/components/reservation-form"
import { DailyTimeSlot, MenuItem, ReservationFormData } from "@/types/reservation"
import { fetchAvailability, fetchMenuItems } from "@/lib/booking-api"
import { useToast } from "@/hooks/use-toast"
import { trackBeginBooking, trackReservationComplete } from "@/lib/gtag"
import { products } from "@/lib/products"
import { Check, ChevronLeft, ChevronRight, Loader2 } from "lucide-react"

type Step = "select" | "form" | "complete"

const WEEK = ["日", "月", "火", "水", "木", "金", "土"]
const DAYS_AHEAD = 90

/** 石垣島（日本時間）での今日の日付と現在時刻（分） */
function jstNow() {
  const d = new Date(Date.now() + 9 * 60 * 60 * 1000)
  const ymd = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`
  return { ymd, minutes: d.getUTCHours() * 60 + d.getUTCMinutes() }
}

function addDays(ymd: string, n: number) {
  const [y, m, d] = ymd.split("-").map(Number)
  const t = new Date(Date.UTC(y, m - 1, d + n))
  return {
    ymd: `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`,
    month: t.getUTCMonth() + 1,
    day: t.getUTCDate(),
    dow: t.getUTCDay(),
  }
}

const hm = (t: string) => t.slice(0, 5).replace(/^0/, "")
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))

function formatDate(ymd: string) {
  const [y, m, d] = ymd.split("-").map(Number)
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return `${m}月${d}日（${WEEK[dow]}）`
}

/** メニューに対応するサイト内の画像（軽量版）を使う */
function thumbFor(menu: MenuItem) {
  return products.find((p) => p.menuId === menu.menu_id)?.images[0] ?? menu.image_url ?? ""
}

function StepLabel({ n, title, done }: { n: number; title: string; done?: boolean }) {
  return (
    <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
      <span
        className={`grid h-6 w-6 place-items-center rounded-full text-xs ${
          done ? "bg-sea text-white" : "bg-sea-pale text-sea-deep"
        }`}
      >
        {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : n}
      </span>
      {title}
    </p>
  )
}

export function ReservationSection({ defaultMenuId }: { defaultMenuId?: string }) {
  const { toast } = useToast()
  const panelRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  const [now] = useState(jstNow)
  // 最終枠（15:00）を過ぎていたら翌日を初期表示
  const [date, setDate] = useState(() => (now.minutes >= 15 * 60 ? addDays(now.ymd, 1).ymd : now.ymd))
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [menu, setMenu] = useState<MenuItem | null>(null)
  const [slots, setSlots] = useState<DailyTimeSlot[]>([])
  const [loading, setLoading] = useState(true)
  const [slot, setSlot] = useState<DailyTimeSlot | null>(null)
  const [step, setStep] = useState<Step>("select")
  const [needMenu, setNeedMenu] = useState(false)
  const [reservation, setReservation] = useState<ReservationFormData | null>(null)

  const days = useMemo(() => Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(now.ymd, i)), [now.ymd])

  useEffect(() => {
    fetchMenuItems()
      .then((items) => {
        setMenuItems(items)
        if (defaultMenuId) setMenu(items.find((m) => m.menu_id === defaultMenuId) ?? null)
      })
      .catch(() => toast({ title: "エラーが発生しました", description: "メニューの取得に失敗しました", variant: "destructive" }))
  }, [toast, defaultMenuId])

  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchAvailability(date)
      .then((s) => alive && setSlots(s))
      .catch((e) =>
        toast({
          title: "エラーが発生しました",
          description: e instanceof Error ? e.message : "予約枠の取得に失敗しました",
          variant: "destructive",
        })
      )
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [date, toast])

  // 選択中の日付を日付バーの見える位置へ
  useEffect(() => {
    // 日付バーだけを横にスクロールする（ページ自体は動かさない）
    const strip = stripRef.current
    const el = strip?.querySelector<HTMLElement>(`[data-date="${date}"]`)
    if (strip && el) {
      strip.scrollTo({ left: el.offsetLeft - strip.offsetLeft - (strip.clientWidth - el.clientWidth) / 2, behavior: "smooth" })
    }
  }, [date, step])

  /** 画面が切り替わったとき、パネルの先頭が画面外にあるときだけ戻す */
  const keepPanelInView = () =>
    requestAnimationFrame(() => {
      const el = panelRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      if (top < 0 || top > window.innerHeight * 0.4) {
        window.scrollTo({ top: window.scrollY + top - 72, behavior: "smooth" })
      }
    })

  const chooseSlot = (s: DailyTimeSlot) => {
    if (!menu) {
      setNeedMenu(true)
      return
    }
    setSlot(s)
    setStep("form")
    trackBeginBooking(menu, s)
    keepPanelInView()
  }

  const backToSelect = () => {
    setStep("select")
    setSlot(null)
    keepPanelInView()
  }

  const scrollStrip = (dir: 1 | -1) =>
    stripRef.current?.scrollBy({ left: dir * stripRef.current.clientWidth * 0.8, behavior: "smooth" })

  const slotState = (s: DailyTimeSlot) => {
    if (s.is_sold_out || s.available_capacity <= 0) return "full" as const
    if (date === now.ymd && toMin(s.start_time) <= now.minutes) return "past" as const
    return "open" as const
  }

  const renderSummary = (editable = false) =>
    menu && slot ? (
      <div className="flex items-center gap-4 rounded-2xl bg-sea-pale/60 p-3 sm:p-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
          <Image src={thumbFor(menu)} alt={menu.name} fill sizes="80px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1 text-sm text-ink">
          <p className="font-semibold">{menu.name}</p>
          <p className="mt-0.5">
            {formatDate(slot.date)} {hm(slot.start_time)}〜{hm(slot.end_time)}
          </p>
          <p className="mt-0.5 text-ink-soft">
            ¥{menu.price.toLocaleString()}／1作品・税込　1組貸切・{slot.capacity}名まで
          </p>
        </div>
        {editable && (
          <button
            type="button"
            onClick={backToSelect}
            className="shrink-0 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-shell"
          >
            変更
          </button>
        )}
      </div>
    ) : null

  if (step === "complete" && reservation) {
    return (
      <div ref={panelRef} className="mx-auto max-w-xl px-2 py-6 sm:px-4">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sea text-white">
            <Check className="h-7 w-7" aria-hidden />
          </span>
          <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">ご予約ありがとうございます</h3>
          <p className="mt-2 text-sm text-ink-soft">
            {reservation.name} 様、ご予約が確定しました。確認メールを {reservation.email} にお送りしています。
          </p>
        </div>
        <div className="mt-6 space-y-3">
          {renderSummary()}
          <dl className="grid grid-cols-[6rem_1fr] gap-y-2 rounded-2xl border border-sand/70 p-4 text-sm text-ink">
            <dt className="text-ink-soft">人数</dt>
            <dd>{reservation.number_of_people}名</dd>
            <dt className="text-ink-soft">電話番号</dt>
            <dd>{reservation.phone_number}</dd>
            {reservation.notes && (
              <>
                <dt className="text-ink-soft">備考</dt>
                <dd className="whitespace-pre-wrap">{reservation.notes}</dd>
              </>
            )}
          </dl>
          <p className="rounded-2xl bg-blush/50 p-4 text-center text-sm text-ink">
            ご予約時間の10分前にお越しください。当日お会いできるのを楽しみにしています。
          </p>
        </div>
      </div>
    )
  }

  if (step === "form" && menu && slot) {
    return (
      <div ref={panelRef} className="mx-auto max-w-xl px-2 py-4 sm:px-4">
        <button
          type="button"
          onClick={backToSelect}
          className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-sea-deep"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          日時を選び直す
        </button>
        {renderSummary(true)}
        <h3 className="mb-4 mt-6 flex items-center gap-2 font-serif text-xl font-semibold text-ink">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-sea-pale font-sans text-xs text-sea-deep">4</span>
          お客様情報
        </h3>
        <ReservationForm
          slot={slot}
          menu={menu}
          onSuccess={(data) => {
            setReservation(data)
            setStep("complete")
            trackReservationComplete(menu, data)
            keepPanelInView()
          }}
          onCancel={backToSelect}
        />
      </div>
    )
  }

  let lastMonth = 0
  return (
    <div ref={panelRef} className="space-y-6 px-2 py-4 sm:px-4">
      {/* 1. プラン */}
      <div>
        <StepLabel n={1} title="プランを選ぶ" done={!!menu} />
        <div className={`grid gap-2 rounded-2xl sm:grid-cols-2 sm:gap-4 ${needMenu && !menu ? "ring-2 ring-rose ring-offset-4" : ""}`}>
          {menuItems.length === 0
            ? [0, 1].map((i) => <div key={i} className="h-[4.5rem] animate-pulse rounded-2xl bg-shell sm:h-56" />)
            : menuItems.map((m) => {
                const active = menu?.menu_id === m.menu_id
                return (
                  <button
                    key={m.menu_id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setMenu(m)
                      setNeedMenu(false)
                    }}
                    className={`group relative flex items-center overflow-hidden rounded-2xl border-2 bg-white text-left transition sm:block ${
                      active ? "border-sea shadow-md" : "border-sand/70 hover:border-sea/50"
                    }`}
                  >
                    <div className="relative h-[4.25rem] w-20 shrink-0 sm:aspect-[16/9] sm:h-auto sm:w-full">
                      <Image src={thumbFor(m)} alt={m.name} fill sizes="(max-width: 640px) 50vw, 400px" className="object-cover" />
                      {active && (
                        <span className="absolute right-1 top-1 grid h-6 w-6 sm:right-2 sm:top-2 sm:h-7 sm:w-7 place-items-center rounded-full bg-sea text-white shadow">
                          <Check className="h-4 w-4" aria-hidden />
                        </span>
                      )}
                    </div>
                    <div className="px-3 py-2 sm:p-4">
                      <p className="text-sm font-semibold leading-snug text-ink sm:text-base">{m.name}</p>
                      <p className="mt-1 text-xs text-ink-soft sm:text-sm">
                        <span className="font-semibold text-ink">¥{m.price.toLocaleString()}</span>／1作品・{m.duration}分
                      </p>
                    </div>
                  </button>
                )
              })}
        </div>
        {needMenu && !menu && <p className="mt-2 text-sm font-semibold text-rose-deep">先にプランを選んでください</p>}
      </div>

      {/* 2. 日にち */}
      <div>
        <StepLabel n={2} title="日にちを選ぶ" done />
        <div className="relative">
          <div
            ref={stripRef}
            className="-mx-2 flex snap-x gap-1.5 overflow-x-auto px-2 pb-2 [scrollbar-width:none] sm:mx-8 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {days.map((d) => {
              const active = d.ymd === date
              const showMonth = d.month !== lastMonth
              lastMonth = d.month
              return (
                <button
                  key={d.ymd}
                  type="button"
                  data-date={d.ymd}
                  aria-pressed={active}
                  aria-label={`${d.month}月${d.day}日（${WEEK[d.dow]}）`}
                  onClick={() => setDate(d.ymd)}
                  className={`flex w-[3.25rem] shrink-0 snap-start flex-col items-center rounded-2xl border py-2 transition ${
                    active ? "border-sea bg-sea text-white shadow" : "border-sand/70 bg-white text-ink hover:border-sea/50"
                  }`}
                >
                  <span className={`text-[10px] leading-none ${active ? "text-white/80" : "text-ink-soft"}`}>
                    {showMonth ? `${d.month}月` : " "}
                  </span>
                  <span className="mt-1 text-lg font-semibold leading-none">{d.day}</span>
                  <span
                    className={`mt-1 text-[11px] leading-none ${
                      active ? "text-white" : d.dow === 0 ? "text-rose-deep" : d.dow === 6 ? "text-sea" : "text-ink-soft"
                    }`}
                  >
                    {d.ymd === now.ymd ? "今日" : WEEK[d.dow]}
                  </span>
                </button>
              )
            })}
          </div>
          <button
            type="button"
            aria-label="前の日付"
            onClick={() => scrollStrip(-1)}
            className="absolute -left-1 top-[calc(50%-4px)] hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-sand bg-white text-ink shadow-sm sm:grid"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="次の日付"
            onClick={() => scrollStrip(1)}
            className="absolute -right-1 top-[calc(50%-4px)] hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-sand bg-white text-ink shadow-sm sm:grid"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* 3. 時間 */}
      <div>
        <StepLabel n={3} title={`時間を選ぶ（${formatDate(date)}）`} />
        <div className="grid min-h-[5.5rem] grid-cols-3 gap-2.5 sm:gap-4">
          {loading ? (
            <div className="col-span-3 flex items-center justify-center gap-2 text-sm text-ink-soft">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              空き状況を確認しています
            </div>
          ) : slots.length === 0 ? (
            <p className="col-span-3 self-center text-center text-sm text-ink-soft">この日は予約できる枠がありません</p>
          ) : (
            slots.map((s) => {
              const st = slotState(s)
              const open = st === "open"
              return (
                <button
                  key={s.slot_id}
                  type="button"
                  disabled={!open}
                  onClick={() => chooseSlot(s)}
                  className={`flex flex-col items-center justify-center rounded-2xl border-2 px-1 py-3 transition ${
                    open
                      ? "border-rose/40 bg-white text-ink hover:border-rose hover:bg-blush/30"
                      : "cursor-not-allowed border-transparent bg-shell text-ink-soft/60"
                  }`}
                >
                  <span className="text-lg font-semibold leading-none sm:text-xl">{hm(s.start_time)}</span>
                  <span className={`mt-1.5 text-[11px] sm:text-xs ${open ? "font-semibold text-rose-deep" : ""}`}>
                    {open ? "◯ 空きあり" : st === "past" ? "受付終了" : "× 満席"}
                  </span>
                </button>
              )
            })
          )}
        </div>
        <p className="mt-3 text-center text-xs text-ink-soft">
          時間をタップすると、そのままお客様情報の入力に進みます（各枠1組貸切・4名まで）
        </p>
      </div>
    </div>
  )
}
