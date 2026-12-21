import { workshop } from "@/data/site";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Hero } from "@/components/site/Hero";
import { Overview } from "@/components/site/Overview";
import { Plans } from "@/components/site/Plans";
import { Reasons } from "@/components/site/Reasons";
import { Gallery } from "@/components/site/Gallery";
import { Flow } from "@/components/site/Flow";
import { Voices } from "@/components/site/Voices";
import { BookingSection } from "@/components/site/BookingSection";
import { Faq } from "@/components/site/Faq";
import { Access } from "@/components/site/Access";
import { StickyCTA } from "@/components/site/StickyCTA";
import Link from "next/link";
import Image from "next/image";
import { getPublishedReports } from "@/data/reports";
import { WorkshopTimes } from "@/components/site/WorkshopTimes";

const title = "石垣島の雨の日の過ごし方に｜室内でできるレジンアート体験";
const description =
  "石垣島で雨が降ったら、室内でレジンアート体験はいかが。本物の砂とレジンで石垣島の海を一枚のアートに。1組貸切・約1時間30分〜2時間・5歳からOK。空きがあれば当日予約もできます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lp" },
  openGraph: { url: "/lp", title, description, images: ["/img/lp-hero.webp"] },
};

export default function RainyDayLP() {
  const family = getPublishedReports().find((r) => r.slug === "ishigaki-resin-art-family-workshop");
  return (
    <>
      <SiteHeader base="" />
      <main>
        <Hero
          eyebrow="For a rainy day in Ishigaki"
          title={
            <>
              雨の日の石垣島は、
              <br />
              工房で海をつくろう。
            </>
          }
          lead="石垣島で雨の日に楽しめる、室内のレジンアート体験です。平得の工房を1組で貸し切って、本物の砂で浜をつくり、好きな青で海を描きます。1作品5,000円から。"
          image={{ src: "/img/lp-hero.webp", alt: "完成したレジンアートを前に笑顔の体験者" }}
          shape="wide"
          tags={["室内だから天気を気にしない", "当日予約OK", "1組貸切・4名まで", "5歳からOK"]}
        />
        <div className="mx-auto max-w-4xl space-y-12 px-5 pt-14 text-ink">
          <section>
            <h2 className="font-serif text-2xl font-semibold">雨で予定が変わったら、当日でも予約できますか？</h2>
            <p className="mt-4 leading-loose">
              空きがあれば当日でもご予約いただけます。<a className="font-semibold text-sea-deep underline underline-offset-4" href="#booking">予約欄</a>でプランを選び、今日の日付と「空きあり」の時刻をご確認ください。各回とも貸切なので、先に1組の予約が入ると、その回は満席です。
            </p>
            <p className="mt-3 leading-loose">
              たとえば午後からなら、13時開始の<Link href="/plans/1" className="font-semibold text-sea-deep underline underline-offset-4">シンプルレジンアート体験</Link>で14時半頃に仕上がります。{workshop.pickup}{workshop.shipping}
              <Link className="text-sea-deep underline underline-offset-4" href="/plans#pickup">今日、島を離れる方への配送案内</Link>
            </p>
          </section>
          <WorkshopTimes />
          {family && (
            <section className="grid items-center gap-6 rounded-3xl bg-linen p-5 sm:grid-cols-2 sm:p-8">
              <Image src={family.hero.src} alt={family.hero.alt} width={520} height={390} className="w-full rounded-2xl" />
              <div>
                <h2 className="font-serif text-xl font-semibold">雨の日に小学5年生が作った海</h2>
                <p className="my-4 leading-loose">砂浜を斜めに置き、水色から深い青へ。色の境目がくっきりしたときは、スタッフが筆の動かし方を実演しました。ご家族は完成した作品をご自宅へ配送することに。</p>
                <Link className="font-semibold text-sea-deep underline underline-offset-4" href={`/reports/${family.slug}`}>写真で見る、砂浜から白波までの制作過程</Link>
              </div>
            </section>
          )}
        </div>
        <Overview />
        <Reasons title="雨の日にれじこら工房が選ばれる理由" />
        <Plans />
        <Gallery />
        <Flow />
        <Voices />
        <BookingSection />
        <Faq />
        <Access />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
