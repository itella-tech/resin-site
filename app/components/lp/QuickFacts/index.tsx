import { workshop } from "@/data/site";
import { storeInfo } from "../StoreInfo/data";

/** AI検索・比較検討向け：体験の要点を最初に一覧で示す */
const facts: { label: string; value: string }[] = [
  { label: "体験内容", value: "海をテーマにしたレジンアートのボード作り（シンプル／フォトの2プラン）" },
  { label: "料金", value: "シンプルレジンアート 5,000円／フォトレジンアート 7,500円（いずれも1作品あたり・税込）" },
  { label: "所要時間", value: "シンプル 約1時間30分／フォト 約2時間（写真選び・レイアウトを含む）" },
  { label: "開始時刻", value: "10:00／13:00／15:00 の1日3枠" },
  { label: "定員", value: "各枠1組貸切・4名まで" },
  { label: "対象年齢", value: "5歳以上（小さなお子様はシンプルレジンアートがおすすめ）" },
  { label: "予約", value: "Webまたは電話。空きがあれば当日予約もOK" },
  { label: "作品の受け取り", value: `${workshop.pickup}${workshop.shipping}` },
  { label: "場所", value: `${storeInfo.address.full}（${storeInfo.address.access}）` },
];

export function QuickFacts() {
  return (
    <section className="bg-white py-14" aria-labelledby="quick-facts-heading">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 id="quick-facts-heading" className="text-3xl font-bold text-center mb-3">体験の概要</h2>
        <p className="text-center text-gray-600 mb-8">
          石垣島・平得の室内工房で、雨の日でも天気を気にせず楽しめるレジンアート体験です。
        </p>
        <dl className="divide-y divide-gray-200 overflow-hidden rounded-2xl ring-1 ring-gray-200">
          {facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:px-6">
              <dt className="font-bold text-ocean-dark">{f.label}</dt>
              <dd className="text-gray-700">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
