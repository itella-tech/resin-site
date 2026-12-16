import { GuideLinks } from "@/components/site/GuideLinks";
import { getPublishedReports } from "@/data/reports";
import { sanshin } from "@/data/sanshin";
import { workshop } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BookingSection } from "@/components/site/BookingSection";
import { StickyCTA } from "@/components/site/StickyCTA";
import { WorkshopTimes } from "@/components/site/WorkshopTimes";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbLd } from "@/components/site/structured-data";
import { products, yen } from "@/lib/products";

const title = "石垣島のものづくり体験｜海を描くレジンアート2種の料金と時間";
const description = "石垣島で親子やカップルのものづくり体験。5歳から参加できる1組貸切の室内工房で、本物の砂とレジンを使って海を描きます。1作品5,000円から、約90〜120分。2人で1作品も作れます。作品例と空き状況を確認できます。";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/plans" },
  openGraph: { title, description, url: "/plans", images: products.map((p) => p.images[0]) },
};

function FamilyExample() {
  const report = getPublishedReports().find((r) => `/reports/${r.slug}` === sanshin.report);
  if (!report) return null;

  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold">初めてでも作れる？ 小学5年生が描いた海</h2>
      <p className="mt-4 leading-loose">
        この日、初めてレジンに触れたお子さんが選んだのは、斜めに伸びる砂浜。浅瀬の水色から沖の深い青へと色を重ね、最後に白い波を立てました。
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {report.gallery.map((image, i) => (
          <figure key={image.src}>
            <Image src={image.src} alt={image.alt} width={720} height={540} sizes="(min-width: 896px) 272px, (min-width: 640px) 31vw, 92vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm leading-relaxed">{i + 1}．{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 leading-loose">
        レジン液の準備を待つ間は、親子で三線を弾く時間に。作品の受け取りには配送を選ばれました。
      </p>
      <Link href={sanshin.report} className="mt-3 inline-block font-semibold text-sea-deep underline underline-offset-4">親子の体験を写真と時間順に見る</Link>
    </section>
  );
}

export default function PlansPage() {
  return (
    <>
      <SiteHeader base="/" hasBooking />
      <JsonLd data={breadcrumbLd([{ name: "れじこら工房", path: "/" }, { name: "体験プラン", path: "/plans" }])} />
      <main className="bg-shell text-ink">
        <div className="mx-auto max-w-4xl space-y-12 px-5 pb-4 pt-8 sm:space-y-16">
          <section>
            <nav aria-label="パンくず" className="text-sm text-ink-soft"><Link href="/">トップ</Link> ／ 体験プラン</nav>
            <h1 className="mt-8 font-serif text-[clamp(1.25rem,6vw,2.25rem)] font-semibold leading-snug">石垣島のものづくり体験<br />海を描くレジンアート2種</h1>
            <p className="mt-5 leading-loose">本物の砂と透明なレジンで、旅で見た海を{workshop.size}のボードに描きます。石垣市平得の室内工房で、5歳から楽しめる1組貸切の体験です。</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6">
              {products.map((p) => (
                <Link key={p.id} href={`/plans/${p.id}`} className="group flex flex-col">
                  <Image src={p.images[0]} alt={`${p.name}の作品例`} width={600} height={400} priority className="aspect-[3/2] w-full rounded-2xl object-cover" />
                  <h2 className="mt-3 font-semibold text-sea-deep underline underline-offset-4 group-hover:no-underline">{p.name.replace("レジンアート", "")}<span className="block sm:inline">レジンアート</span></h2>
                  <p className="mt-2 text-sm leading-relaxed">{p.id === 1 ? "砂浜の形も海の色も、自分で決めたい方に。" : "旅の写真を砂のフレームで飾りたい方に。"}</p>
                  <p className="mt-auto pt-2 font-serif text-xl font-semibold sm:text-3xl">{yen(p.price)}</p>
                  <p className="text-sm text-ink-soft">{p.durationLabel}</p>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-sm leading-loose">1作品あたりの税込料金です。体験後に現金・カードでお支払いいただけます。</p>
            <nav aria-label="体験プランのご案内" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-sea-deep underline underline-offset-4">
              <a href="#times">終了時刻の目安</a>
              <a href="#pickup">最終日の配送とアクセス</a>
            </nav>
            <a href="#booking" className="mt-5 inline-block rounded-full bg-rose px-6 py-3 font-bold text-white hover:bg-rose-deep">空き状況を見る</a>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-semibold">親子やカップルで作るときの料金は？</h2>
            <p className="mt-4 leading-loose">2人で1作品を一緒に作ることも、1人ずつ違うプランを選ぶこともできます。フォト用の写真はスマホから工房で印刷できます。</p>
            <dl className="my-4 divide-y divide-sand rounded-2xl bg-white px-5">
              {([
                ["2人でシンプルを1作品", products[0].price],
                ["2人でフォトを1作品", products[1].price],
                ["シンプルとフォトを各1作品", products[0].price + products[1].price],
              ] as const).map(([label, price]) => (
                <div key={label} className="flex items-center justify-between gap-3 py-4">
                  <dt>{label}</dt>
                  <dd className="shrink-0 font-semibold">{yen(price)}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm leading-loose">表示は2人分の合計（税込・送料別）です。{workshop.capacity}{workshop.children}</p>
            <GuideLinks />
          </section>
          <FamilyExample />
          <WorkshopTimes />
          <section id="pickup" className="scroll-mt-20 rounded-3xl bg-linen p-6 sm:p-9">
            <h2 className="font-serif text-2xl font-semibold">石垣島を離れる日でも作れますか？</h2>
            <p className="mt-4 leading-loose">旅行最終日でも体験できます。{workshop.pickup}{workshop.shipping}</p>
            <p className="mt-3 leading-loose">たとえば、翌朝の便で帰るなら配送がおすすめです。シンプル1作品と送料を合わせて{yen(products[0].price + workshop.shippingFee)}です。</p>
            <p className="mt-3 leading-loose">{workshop.drive}{workshop.parking} <Link href="/#access" className="text-sea-deep underline">駐車場と地図を見る</Link></p>
          </section>
        </div>
        <BookingSection />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
