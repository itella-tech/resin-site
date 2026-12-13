"use client"

import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { DailyTimeSlot, MenuItem, ReservationFormData } from "@/types/reservation"
import { createReservation } from "@/lib/booking-api"
import { useToast } from "@/hooks/use-toast"
import { trackBeginBooking, trackReservationComplete } from "@/lib/gtag"

const formSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.string().email("正しいメールアドレスを入力してください"),
  phone_number: z.string().min(1, "電話番号を入力してください"),
  number_of_people: z.coerce.number().min(1, "人数を入力してください"),
  notes: z.string().optional(),
})

interface ReservationFormProps {
  slot: DailyTimeSlot
  menu: MenuItem
  onSuccess: (formData: ReservationFormData) => void
  onCancel: () => void
}

export function ReservationForm({ slot, menu, onSuccess, onCancel }: ReservationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  // LP と /booking の両方で、同じフォームの再描画では再送しない。
  const started = useRef<string | null>(null)
  useEffect(() => {
    const key = JSON.stringify([menu.menu_id, slot.date, slot.slot_id])
    if (started.current === key) return
    started.current = key
    trackBeginBooking(menu, slot)
  }, [menu, slot])

  const form = useForm<ReservationFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone_number: "",
      number_of_people: 1,
      notes: "",
    },
  })

  const onSubmit = async (data: ReservationFormData) => {
    try {
      setIsSubmitting(true)

      // 顧客情報と予約を保存（サーバー側で空きを再確認）
      let reservationId: string | undefined
      try {
        const created = await createReservation({
          slot_id: slot.slot_id,
          menu_id: menu.menu_id,
          date: slot.date,
          name: data.name,
          email: data.email,
          phone_number: data.phone_number,
          number_of_people: data.number_of_people,
          notes: data.notes,
        })
        reservationId = created.reservation_id
      } catch (error) {
        toast({
          title: "エラーが発生しました",
          description: error instanceof Error ? error.message : "予約の保存に失敗しました",
          variant: "destructive",
        })
        return
      }

      // 保存成功が予約確定の時点。確認メールの遅延や失敗を待たずに計測する。
      trackReservationComplete(menu, {
        reservation_id: reservationId,
        date: slot.date,
        time: slot.start_time,
        number_of_people: data.number_of_people,
      })

      // 予約確認メールを送信
      const emailData = {
        ...data,
        planName: menu.name,
        date: slot.date,
        time: `${slot.start_time} - ${slot.end_time}`,
        menu_id: menu.menu_id
      }
      
      try {
        const response = await fetch('/api/email/send-confirmation', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(emailData),
        });
        
        const result = (await response.json()) as { success?: boolean };
        
        if (!result.success) {
          toast({
            title: "メール送信に失敗しました",
            description: "予約は完了していますが、確認メールの送信に失敗しました",
            variant: "destructive",
          });
        } else {
          toast({
            title: "予約が完了しました",
            description: "ご予約の確認メールをお送りしました",
          });
        }
      } catch (error) {
        console.error('メール送信エラー:', error);
        toast({
          title: "メール送信に失敗しました",
          description: "予約は完了していますが、確認メールの送信に失敗しました",
          variant: "destructive",
        });
      }

      onSuccess({ ...emailData, reservation_id: reservationId })
    } catch {
      toast({
        title: "エラーが発生しました",
        description: "予約の保存に失敗しました",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            お名前 <span className="text-destructive">*</span>
          </label>
          <Input
            id="name"
            autoComplete="name"
            {...form.register("name")}
            placeholder="山田 花子"
          />
          {form.formState.errors.name && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            メールアドレス <span className="text-destructive">*</span>
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            {...form.register("email")}
            placeholder="example@example.com"
          />
          {form.formState.errors.email && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone_number" className="block text-sm font-medium mb-1">
            電話番号 <span className="text-destructive">*</span>
          </label>
          <Input
            id="phone_number"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            {...form.register("phone_number")}
            placeholder="090-1234-5678"
          />
          {form.formState.errors.phone_number && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.phone_number.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            制作する人数（見学者を除く） <span className="text-destructive">*</span>
          </label>
          <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="制作する人数（見学者を除く）">
            {Array.from({ length: Math.max(1, slot.capacity) }, (_, i) => i + 1).map((n) => {
              const active = Number(form.watch("number_of_people")) === n
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => form.setValue("number_of_people", n, { shouldValidate: true })}
                  className={`rounded-xl border-2 py-2.5 text-sm font-semibold transition ${
                    active ? "border-sea bg-sea text-white" : "border-sand/70 bg-white text-ink hover:border-sea/50"
                  }`}
                >
                  {n}名
                </button>
              )
            })}
          </div>
          {form.formState.errors.number_of_people && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.number_of_people.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium mb-1">
            備考
          </label>
          <p id="notes-help" className="mb-2 text-sm text-ink-soft">
            共同制作やプランの組み合わせをご希望の場合は、内訳をお知らせください。
          </p>
          <Textarea
            id="notes"
            {...form.register("notes")}
            aria-describedby="notes-help"
            placeholder="例：2人で1作品、シンプル1点＋フォト1点など"
          />
          {form.formState.errors.notes && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.notes.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel} className="sm:w-auto">
          戻る
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 rounded-full bg-rose text-base font-semibold text-white hover:bg-rose-deep sm:px-10"
        >
          {isSubmitting ? "送信中…" : "この内容で予約を確定する"}
        </Button>
      </div>
      <p className="text-center text-xs text-muted-foreground">お支払いは体験後、現金またはクレジットカードでお願いします</p>
    </form>
  )
}
