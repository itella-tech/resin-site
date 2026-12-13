import { slotTimes } from "@/data/site";
import { products } from "@/lib/products";

function shift(time: string, offset: number) {
  const [h, m] = time.split(":").map(Number);
  const minutes = h * 60 + m + offset;
  return [Math.floor(minutes / 60), minutes % 60].map((v) => String(v).padStart(2, "0")).join(":");
}

export function WorkshopTimes() {
  return (
    <section id="times" aria-labelledby="times-title" className="scroll-mt-20">
      <h2 id="times-title" className="font-serif text-2xl font-semibold text-ink">何時に来て、何時に終わる？</h2>
      <p className="mt-3 leading-relaxed text-ink-soft">ご来店は開始の10分前にお願いします。終了時刻は制作の進み具合で前後します。</p>
      <div className="mt-5 overflow-hidden rounded-2xl border border-sand bg-white">
        <table className="w-full table-fixed text-center text-sm tabular-nums text-ink sm:text-base">
          <caption className="sr-only">来店時刻とプラン別の終了予定時刻</caption>
          <thead className="bg-sea-pale text-sea-deep">
            <tr>
              <th scope="col" className="py-3">来店</th>
              <th scope="col">開始</th>
              {products.map((p) => (
                <th key={p.id} scope="col" className="text-xs sm:text-sm">{p.name.replace("レジンアート", "")}<br />終了目安</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slotTimes.map((start) => (
              <tr key={start} className="border-t border-sand/60">
                <td className="py-4">{shift(start, -10)}</td>
                <th scope="row" className="text-sea-deep">{start}</th>
                {products.map((p) => <td key={p.id}>{shift(start, p.durationMin)}頃</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        予約画面ではどちらも2時間枠です。次の予定がある方は、移動やお支払いの時間にも余裕をみてください。
      </p>
    </section>
  );
}
