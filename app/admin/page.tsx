"use client";

import { useCallback, useEffect, useState } from "react";
import { addDays, format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";
import type { AdminReservation } from "@/lib/admin-queries";
import type { MenuItem } from "@/types/reservation";

type DaySlot = {
  slot_id: string;
  start_time: string;
  end_time: string;
  capacity: number;
  is_sold_out: boolean;
  available_capacity: number;
  reservations: AdminReservation[];
};

type Tab = "day" | "upcoming" | "menu";

const hm = (t: string) => t.slice(0, 5).replace(/^0/, "");
const dateLabel = (d: string) => format(parseISO(d), "M月d日(E)", { locale: ja });
const todayStr = () => format(new Date(), "yyyy-MM-dd");
// D1 の datetime('now') は UTC の "YYYY-MM-DD HH:MM:SS"。日本時間で表示する
const jst = (utc: string) =>
  new Date(`${utc.replace(" ", "T")}Z`).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
const SOURCE_LABEL: Record<string, string> = { web: "サイト", phone: "電話", instagram: "Instagram", other: "その他" };

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  // ページURLに認証情報が含まれていても動くよう、origin から絶対URLを組み立てる
  const res = await fetch(new URL(url, window.location.origin), {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  const body = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!res.ok) throw new Error(body?.error ?? "通信に失敗しました");
  return body as T;
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("day");
  const [date, setDate] = useState(todayStr);
  const [menus, setMenus] = useState<MenuItem[]>([]);

  const loadMenus = useCallback(() => api<MenuItem[]>("/api/admin/menu").then(setMenus), []);
  useEffect(() => {
    loadMenus().catch(() => {});
  }, [loadMenus]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <h1 className="font-bold">れじこら工房 予約管理</h1>
          <a href="/lp" target="_blank" rel="noreferrer" className="text-sm text-sky-700 underline">
            サイトを見る
          </a>
        </div>
        <nav className="mx-auto flex max-w-3xl gap-1 px-4">
          {(
            [
              ["day", "日別"],
              ["upcoming", "今後の予約"],
              ["menu", "メニュー"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`border-b-2 px-4 py-2 text-sm font-semibold ${
                tab === key ? "border-sky-600 text-sky-700" : "border-transparent text-slate-500"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        {tab === "day" && <DayView date={date} setDate={setDate} menus={menus} />}
        {tab === "upcoming" && (
          <UpcomingView
            onOpenDay={(d) => {
              setDate(d);
              setTab("day");
            }}
          />
        )}
        {tab === "menu" && <MenuView menus={menus} reload={loadMenus} />}
      </main>
    </div>
  );
}

/* ───────── 日別 ───────── */

function DayView({ date, setDate, menus }: { date: string; setDate: (d: string) => void; menus: MenuItem[] }) {
  const { toast } = useToast();
  const [slots, setSlots] = useState<DaySlot[] | null>(null);
  const [addingSlot, setAddingSlot] = useState<string | null>(null);

  const load = useCallback(async () => {
    setSlots(null);
    try {
      const data = await api<{ slots: DaySlot[] }>(`/api/admin/day?date=${date}`);
      setSlots(data.slots);
    } catch (e) {
      toast({ title: "読み込みに失敗しました", description: String((e as Error).message), variant: "destructive" });
    }
  }, [date, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const shift = (n: number) => setDate(format(addDays(parseISO(date), n), "yyyy-MM-dd"));

  const toggleSoldOut = async (slot: DaySlot) => {
    try {
      await api("/api/admin/sold-out", {
        method: "POST",
        body: JSON.stringify({ slot_id: slot.slot_id, date, sold_out: !slot.is_sold_out }),
      });
      toast({ title: slot.is_sold_out ? "売止を解除しました" : "売止にしました" });
      load();
    } catch (e) {
      toast({ title: "変更できませんでした", description: (e as Error).message, variant: "destructive" });
    }
  };

  const cancel = async (r: AdminReservation) => {
    if (!window.confirm(`${dateLabel(r.reservation_date)} ${hm(r.start_time)} の ${r.name} 様の予約をキャンセルしますか？\nお客様への連絡は別途お願いします。`)) return;
    try {
      await api(`/api/admin/reservations?id=${encodeURIComponent(r.reservation_id)}`, { method: "DELETE" });
      toast({ title: "キャンセルしました", description: "枠が空きに戻りました" });
      load();
    } catch (e) {
      toast({ title: "キャンセルできませんでした", description: (e as Error).message, variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <button onClick={() => shift(-1)} className="rounded-lg border bg-white px-3 py-2" aria-label="前の日">
          ←
        </button>
        <input
          type="date"
          value={date}
          onChange={(e) => e.target.value && setDate(e.target.value)}
          className="flex-1 rounded-lg border bg-white px-3 py-2"
        />
        <button onClick={() => shift(1)} className="rounded-lg border bg-white px-3 py-2" aria-label="次の日">
          →
        </button>
        <button onClick={() => setDate(todayStr())} className="rounded-lg border bg-white px-3 py-2 text-sm">
          今日
        </button>
      </div>
      <h2 className="mb-3 text-lg font-bold">{dateLabel(date)}</h2>

      {!slots ? (
        <p className="text-slate-500">読み込み中…</p>
      ) : (
        <ul className="space-y-4">
          {slots.map((slot) => {
            const r = slot.reservations[0];
            const status = r ? "予約あり" : slot.is_sold_out ? "売止" : "空き";
            const color = r ? "bg-sky-600" : slot.is_sold_out ? "bg-slate-500" : "bg-emerald-600";
            return (
              <li key={slot.slot_id} className="rounded-xl border bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold">
                    {hm(slot.start_time)}〜{hm(slot.end_time)}
                  </p>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold text-white ${color}`}>{status}</span>
                </div>

                {slot.reservations.map((res) => (
                  <div key={res.reservation_id} className="mt-3 rounded-lg bg-sky-50 p-3 text-sm">
                    <p className="text-base font-bold">
                      {res.name} 様（{res.number_of_people}名）
                    </p>
                    <p>{res.menu_name}</p>
                    {res.phone_number && (
                      <p>
                        電話：<a href={`tel:${res.phone_number}`} className="text-sky-700 underline">{res.phone_number}</a>
                      </p>
                    )}
                    {res.email && <p className="break-all">メール：{res.email}</p>}
                    {res.notes && <p className="mt-1 whitespace-pre-wrap">備考：{res.notes}</p>}
                    <p className="mt-1 text-xs text-slate-500">
                      受付：{SOURCE_LABEL[res.source] ?? res.source}・{jst(res.created_at)}
                    </p>
                    <button
                      onClick={() => cancel(res)}
                      className="mt-2 rounded-lg border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-700"
                    >
                      この予約をキャンセル
                    </button>
                  </div>
                ))}

                {!r && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {!slot.is_sold_out && (
                      <button
                        onClick={() => setAddingSlot(addingSlot === slot.slot_id ? null : slot.slot_id)}
                        className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white"
                      >
                        電話・Instagramの予約を登録
                      </button>
                    )}
                    <button
                      onClick={() => toggleSoldOut(slot)}
                      className="rounded-lg border px-3 py-1.5 text-sm font-semibold"
                    >
                      {slot.is_sold_out ? "売止を解除" : "売止にする"}
                    </button>
                  </div>
                )}

                {addingSlot === slot.slot_id && !r && (
                  <AddReservationForm
                    slot={slot}
                    date={date}
                    menus={menus}
                    onDone={() => {
                      setAddingSlot(null);
                      load();
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function AddReservationForm({
  slot,
  date,
  menus,
  onDone,
}: {
  slot: DaySlot;
  date: string;
  menus: MenuItem[];
  onDone: () => void;
}) {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSaving(true);
    try {
      await api("/api/admin/reservations", {
        method: "POST",
        body: JSON.stringify({
          slot_id: slot.slot_id,
          date,
          menu_id: f.get("menu_id"),
          name: f.get("name"),
          phone_number: f.get("phone_number"),
          email: f.get("email"),
          number_of_people: Number(f.get("number_of_people")),
          notes: f.get("notes"),
          source: f.get("source"),
        }),
      });
      toast({ title: "予約を登録しました" });
      onDone();
    } catch (err) {
      toast({ title: "登録できませんでした", description: (err as Error).message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const field = "w-full rounded-lg border px-3 py-2";
  return (
    <form onSubmit={submit} className="mt-3 grid gap-3 rounded-lg bg-slate-50 p-3 text-sm">
      <label className="grid gap-1">
        受付方法
        <select name="source" className={field} defaultValue="phone">
          <option value="phone">電話</option>
          <option value="instagram">Instagram</option>
          <option value="other">その他</option>
        </select>
      </label>
      <label className="grid gap-1">
        プラン
        <select name="menu_id" className={field} required>
          {menus.map((m) => (
            <option key={m.menu_id} value={m.menu_id}>
              {m.name}（{m.duration}分・¥{m.price.toLocaleString()}）
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        お名前 *
        <input name="name" required className={field} />
      </label>
      <label className="grid gap-1">
        電話番号
        <input name="phone_number" type="tel" className={field} />
      </label>
      <label className="grid gap-1">
        メールアドレス
        <input name="email" type="email" className={field} />
      </label>
      <label className="grid gap-1">
        人数 *（{slot.capacity}名まで）
        <input name="number_of_people" type="number" min={1} max={slot.capacity} defaultValue={2} required className={field} />
      </label>
      <label className="grid gap-1">
        備考
        <textarea name="notes" rows={2} className={field} />
      </label>
      <p className="text-xs text-slate-500">ここから登録しても確認メールは送られません。</p>
      <button disabled={saving} className="rounded-lg bg-sky-600 py-2 font-semibold text-white disabled:opacity-50">
        {saving ? "登録中…" : "登録する"}
      </button>
    </form>
  );
}

/* ───────── 今後の予約 ───────── */

function UpcomingView({ onOpenDay }: { onOpenDay: (date: string) => void }) {
  const [list, setList] = useState<AdminReservation[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<AdminReservation[]>(`/api/admin/upcoming?from=${todayStr()}`)
      .then(setList)
      .catch((e) => setError((e as Error).message));
  }, []);

  if (error) return <p className="text-red-700">{error}</p>;
  if (!list) return <p className="text-slate-500">読み込み中…</p>;
  if (list.length === 0) return <p className="text-slate-500">今日から60日間の予約はありません。</p>;

  return (
    <ul className="divide-y rounded-xl border bg-white">
      {list.map((r) => (
        <li key={r.reservation_id}>
          <button onClick={() => onOpenDay(r.reservation_date)} className="flex w-full items-center gap-4 p-4 text-left hover:bg-slate-50">
            <div className="w-28 shrink-0">
              <p className="font-bold">{dateLabel(r.reservation_date)}</p>
              <p className="text-sm text-slate-600">{hm(r.start_time)}〜</p>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                {r.name} 様（{r.number_of_people}名）
              </p>
              <p className="truncate text-sm text-slate-600">
                {r.menu_name}・{SOURCE_LABEL[r.source] ?? r.source}
              </p>
            </div>
            <span className="text-slate-400">›</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ───────── メニュー ───────── */

function MenuView({ menus, reload }: { menus: MenuItem[]; reload: () => Promise<void> }) {
  const { toast } = useToast();

  const save = async (e: React.FormEvent<HTMLFormElement>, menu_id: string) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      await api("/api/admin/menu", {
        method: "PATCH",
        body: JSON.stringify({
          menu_id,
          name: f.get("name"),
          description: f.get("description"),
          price: Number(f.get("price")),
          duration: Number(f.get("duration")),
        }),
      });
      toast({ title: "保存しました", description: "予約画面にすぐ反映されます" });
      reload();
    } catch (err) {
      toast({ title: "保存できませんでした", description: (err as Error).message, variant: "destructive" });
    }
  };

  const field = "w-full rounded-lg border px-3 py-2";
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        予約画面に出るプラン名・説明・料金・所要時間を変えられます。プラン紹介ページの文章は別管理なので、変えたときは合わせて直してください。
      </p>
      {menus.map((m) => (
        <form key={m.menu_id} onSubmit={(e) => save(e, m.menu_id)} className="grid gap-3 rounded-xl border bg-white p-4 text-sm">
          <label className="grid gap-1">
            プラン名
            <input name="name" defaultValue={m.name} required className={field} />
          </label>
          <label className="grid gap-1">
            説明
            <textarea name="description" defaultValue={m.description} rows={3} className={field} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1">
              料金（円・税込）
              <input name="price" type="number" min={0} defaultValue={m.price} required className={field} />
            </label>
            <label className="grid gap-1">
              所要時間（分）
              <input name="duration" type="number" min={10} defaultValue={m.duration} required className={field} />
            </label>
          </div>
          <button className="rounded-lg bg-sky-600 py-2 font-semibold text-white">保存</button>
        </form>
      ))}
    </div>
  );
}
