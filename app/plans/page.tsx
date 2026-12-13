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

const title = "石垣島のレジンアート体験｜料金・所要時間・作品の受け取り";
const description = "れじこら工房の2プランを比較。海を描くシンプルは1作品5,000円、スマホの写真を使うフォトは7,500円。各回の終了時刻の目安と、旅行最終日の作品の受け取り方法をご案内します。";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/plans" },
  openGraph: { title, description, url: "/plans", images: products.map((p) => p.images[0]) },
};

export default function PlansPage() {
  return (
    <>
      <SiteHeader base="/" hasBooking />
      <JsonLd data={breadcrumbLd([{ name: "れじこら工房", path: "/" }, { name: "体験プラン", path: "/plans" }])} />
      <main className="bg-shell text-ink">
        <div className="mx-auto max-w-4xl space-y-12 px-5 pb-4 pt-8 sm:space-y-16">
          <section>
            <nav aria-label="パンくず" className="text-sm text-ink-soft"><Link href="/">トップ</Link> ／ 体験プラン</nav>
            <h1 className="mt-8 font-serif text-[clamp(1.25rem,6vw,2.25rem)] font-semibold leading-snug">石垣島のレジンアート体験<br />料金と時間で選ぶ2プラン</h1>
            <p className="mt-5 leading-loose">海と砂浜を広く描くならシンプル、旅の写真を飾るならフォト。どちらも石垣市平得のれじこら工房で、5歳から体験できます。各回1組貸切で、定員は4名です。</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6">
              {products.map((p) => (
                <Link key={p.id} href={`/plans/${p.id}`} className="group">
                  <Image src={p.images[0]} alt={`${p.name}の作品例`} width={600} height={400} priority className="aspect-[3/2] w-full rounded-2xl object-cover" />
                  <h2 className="mt-3 font-semibold text-sea-deep underline underline-offset-4 group-hover:no-underline">{p.name.replace("レジンアート", "")}<span className="block sm:inline">レジンアート</span></h2>
                  <p className="mt-2 font-serif text-xl font-semibold sm:text-3xl">{yen(p.price)}</p>
                  <p className="text-sm text-ink-soft">{p.durationLabel}</p>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-sm leading-loose">料金は1作品あたりの税込価格です。体験後に現金またはクレジットカードでお支払いください。</p>
            <a href="#booking" className="mt-5 inline-block rounded-full bg-rose px-6 py-3 font-bold text-white hover:bg-rose-deep">空き状況を見る</a>
          </section>
          <WorkshopTimes />
          <section id="pickup" className="scroll-mt-20 rounded-3xl bg-linen p-6 sm:p-9">
            <h2 className="font-serif text-2xl font-semibold">石垣島を離れる日でも作れますか？</h2>
            <p className="mt-4 leading-loose">旅行最終日でも体験できます。レジンが固まるまで時間がかかるため、当日は作品を持ち帰れません。翌日以降に工房で受け取るか、ご自宅への配送（送料別途）をお選びください。</p>
            <p className="mt-3 leading-loose">フォトプランではスマートフォンの写真を工房で印刷できます。旅の途中で撮った写真も、印刷して持参する必要はありません。</p>
          </section>
        </div>
        <BookingSection />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
