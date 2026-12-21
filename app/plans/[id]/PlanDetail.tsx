import { GuideLinks } from "@/components/site/GuideLinks";
import Link from "next/link";
import Image from "next/image";
import { Clock, Users, Baby, CalendarClock } from "lucide-react";
import { type Product, products, yen } from "@/lib/products";
import { getReportsForPlan } from "@/data/reports";
import { faqItems, slotTimes, storeInfo, workshop } from "@/data/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbLd, faqLd, planLd } from "@/components/site/structured-data";
import { Flow } from "@/components/site/Flow";
import { Voices } from "@/components/site/Voices";
import { BookingSection } from "@/components/site/BookingSection";
import { Access } from "@/components/site/Access";
import { StickyCTA } from "@/components/site/StickyCTA";
import { PhoneLink } from "@/components/site/PhoneLink";

const planFaqIds = ["share", "mixed", "reservation", "companion", "duration", "slots", "kids", "pickup", "payment", "photo"] as const;

export function PlanDetail({ product: p }: { product: Product }) {
  const other = products.find((x) => x.id !== p.id)!;
  const reports = getReportsForPlan(p.id);
  const faqs = faqItems.filter(
    (f) => (planFaqIds as readonly string[]).includes(f.id) && (p.id === 2 || f.id !== "photo"),
  );
  const specs = [
    { icon: Clock, label: "所要時間", value: p.durationLabel },
    { icon: CalendarClock, label: "開始時刻", value: slotTimes.join("／") },
    { icon: Users, label: "定員", value: "1組貸切・4名まで" },
    { icon: Baby, label: "対象年齢", value: p.age },
  ];

  return (
    <>
      <JsonLd data={planLd(p)} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "れじこら工房", path: "/" },
          { name: "体験プラン", path: "/plans" },
          { name: p.name, path: `/plans/${p.id}` },
        ])}
      />
      <SiteHeader base="/" hasBooking />
      <main>
        <section className="bg-linen">
          <div className="mx-auto max-w-6xl px-5 pb-14 pt-6 md:pb-20">
            <nav aria-label="パンくず" className="text-sm text-ink-soft">
              <Link href="/" className="hover:text-ink">トップ</Link>
              <span className="mx-2">/</span>
              <Link href="/plans" className="hover:text-ink">体験プラン</Link>
              <span className="mx-2">/</span>
              <span className="text-ink">{p.name}</span>
            </nav>
            <div className="mt-6 grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
              <div className="grid grid-cols-2 gap-3">
                {p.images.map((src, i) => (
                  <div
                    key={src}
                    className={`relative overflow-hidden rounded-3xl ${
                      i === 0 ? "col-span-2 aspect-[3/2]" : p.images.length % 2 === 0 && i === p.images.length - 1 ? "col-span-2 aspect-[2/1]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image src={src} alt={`${p.name}の作品例 ${i + 1}`} fill priority={i === 0} sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-en text-lg italic text-rose">{p.en}</p>
                <h1 className="mt-1 font-serif text-3xl font-semibold leading-snug text-ink md:text-[2.4rem]">
                  {p.name}体験
                </h1>
                <p className="mt-2 text-lg text-sea-deep">{p.catch}</p>
                <p className="mt-5 leading-loose text-ink">{p.summary}</p>
                <p className="mt-6 flex items-baseline gap-1 font-serif text-ink">
                  <span className="text-4xl font-semibold">{p.price.toLocaleString()}</span>
                  <span>円</span>
                  <span className="ml-1 text-sm text-ink-soft">／1作品・税込（現金・クレジットカード）</span>
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {specs.map((s) => (
                    <div key={s.label} className="rounded-2xl bg-white p-4">
                      <dt className="flex items-center gap-1 text-xs font-bold text-sea-deep">
                        <s.icon className="h-4 w-4" aria-hidden />
                        {s.label}
                      </dt>
                      <dd className="mt-1 text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href="#booking" className="flex-1 rounded-full bg-rose px-6 py-4 text-center font-semibold text-white shadow-lg shadow-rose/25 hover:bg-rose-deep">
                    空きを見て予約する
                  </a>
                  <PhoneLink location="plan_detail" className="flex-1 rounded-full border border-ink/20 bg-white px-6 py-4 text-center font-semibold text-ink">
                    電話で予約（{storeInfo.tel}）
                  </PhoneLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-shell py-16 md:py-20">
          <div className="mx-auto grid max-w-5xl gap-12 px-5 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">どんな体験？</h2>
              {p.description.map((d) => (
                <p key={d} className="mt-4 leading-loose text-ink-soft">{d}</p>
              ))}
              <h3 className="mt-8 font-serif text-xl font-semibold text-ink">こんな方におすすめ</h3>
              <ul className="mt-3 space-y-2 text-ink">
                {p.recommend.map((r) => (
                  <li key={r} className="flex gap-2"><span className="text-rose" aria-hidden>♡</span>{r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-linen p-7">
              <h2 className="font-serif text-2xl font-semibold text-ink">制作の流れ</h2>
              <ol className="mt-5 space-y-3">
                {p.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-ink">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sea font-en italic text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <h3 className="mt-8 font-serif text-lg font-semibold text-ink">ご案内</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-soft">
                {p.notes.map((n) => <li key={n}>{n}</li>)}
                <li>作品サイズは{workshop.size}です。</li>
                <li>{workshop.pickup}{workshop.shipping}</li>
                <li>会場：{storeInfo.address.full}（{storeInfo.address.access}）</li>
              </ul>
            </div>
          </div>
        </section>

        {p.id === 1 && (
          <section aria-labelledby="ocean-board" className="bg-shell pb-14 md:pb-20">
            <div className="mx-auto max-w-5xl px-5">
              <h2 id="ocean-board" className="font-serif text-2xl font-semibold text-ink">石垣島の海を一枚のボードに。砂浜と波をどう描く？</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <figure>
                  <Image src="/img/reports/ishigaki-resin-sand-beach.webp" alt="木のボードに砂を落として斜めの海岸線を作る手元" width={1600} height={1067} className="h-auto w-full rounded-2xl" />
                  <figcaption className="mt-3 leading-loose text-ink-soft">まずは砂浜の形から。初めて挑戦した小学5年生は、縦にも横にも飾れるよう、海岸線を斜めに引きました。</figcaption>
                </figure>
                <figure>
                  <Image src="/img/reports/ishigaki-resin-white-wave.webp" alt="青く塗った海にスタッフが温風で白い波を広げる様子" width={1600} height={1067} className="h-auto w-full rounded-2xl" />
                  <figcaption className="mt-3 leading-loose text-ink-soft">浅瀬の水色から沖の深い青へと色を重ね、仕上げに白波を立てます。この日は1本目をスタッフが実演し、2本目からはお子さんが白いレジンを垂らしました。</figcaption>
                </figure>
              </div>
              <div className="mt-7 rounded-2xl bg-linen p-6 text-ink">
                <h3 className="font-semibold">2人で作る場合の料金と、帰りの時間の目安</h3>
                <p className="mt-2 leading-loose">親子やカップルで{workshop.size}のボードを1枚作るなら合計{yen(p.price)}、1人1枚ずつなら合計{yen(p.price * 2)}です（税込・送料別）。共同制作のときは、予約の備考欄に「2人で1作品」とお書きください。</p>
                <p className="mt-2 leading-loose">13時の回なら12時50分にご来店いただき、14時30分ごろに制作終了です。作品を乾かす時間が必要なので、翌朝に島を離れる方には配送をおすすめします。1作品を配送する場合は送料込みで{yen(p.price + workshop.shippingFee)}です。</p>
                <a href="#booking" className="mt-4 inline-block font-semibold text-sea-deep underline underline-offset-4">シンプルレジンアートの空き状況を見る</a>
              </div>
            </div>
          </section>
        )}

        <section className="bg-shell pb-16 md:pb-20">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="mb-6 text-center font-serif text-2xl font-semibold text-ink">{p.name}のよくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.id} className="group rounded-2xl border border-sand/70 bg-white px-5 md:px-7" open>
                  <summary className="cursor-pointer list-none py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    <span className="mr-2 font-en text-xl italic text-rose">Q.</span>
                    {f.question}
                  </summary>
                  <p className="pb-5 leading-loose text-ink-soft">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {reports.length > 0 && (
          <section className="bg-linen py-14">
            <div className="mx-auto max-w-3xl px-5">
              <h2 className="mb-6 text-center font-serif text-2xl font-semibold text-ink">このプランの体験レポート</h2>
              <ul className="space-y-3">
                {reports.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/reports/${r.slug}`} className="flex items-center gap-4 rounded-2xl bg-white p-3 hover:shadow-sm">
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image src={r.hero.src} alt={r.hero.alt} fill sizes="96px" className="object-cover" />
                      </div>
                      <span className="font-semibold text-ink">{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Flow />
        <Voices />
        <BookingSection defaultMenuId={p.menuId} />

        <section className="bg-linen py-14">
          <div className="mx-auto max-w-3xl px-5">
            <Link href="/plans" className="mb-6 block text-center font-semibold text-sea-deep underline underline-offset-4">
              2つの体験プランの料金・終了時刻を比較する
            </Link>
            <GuideLinks />
            <Link href={`/plans/${other.id}`} className="mt-3 flex items-center gap-5 rounded-[2rem] bg-white p-4 hover:shadow-md">
              <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-2xl">
                <Image src={other.images[0]} alt={`${other.name}の作品例`} fill sizes="128px" className="object-cover" />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-ink">{other.name}</p>
                <p className="text-sm text-ink-soft">
                  {other.price.toLocaleString()}円・{other.durationLabel}｜{other.catch}
                </p>
              </div>
            </Link>
          </div>
        </section>

        <Access />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
