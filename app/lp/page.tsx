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
import { ReportsTeaser } from "@/components/ReportsTeaser";
import { answerSummary } from "@/data/site";

const title = "石垣島の雨の日の過ごし方に｜室内でできるレジンアート体験";
const description =
  "石垣島で雨が降ったら、室内でレジンアート体験はいかが。本物の砂とレジンで石垣島の海を一枚のアートに。1組貸切・約1時間30分〜2時間・5歳からOK。空きがあれば当日予約もできます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lp" },
  openGraph: { url: "/lp", title, description },
};

export default function RainyDayLP() {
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
          lead="外はしとしと雨でも、工房の中はいつもの青い海。雨音をBGMに、本物の砂とレジンでオリジナルの海のアートを仕上げる、ゆったりとした時間をどうぞ。"
          image={{ src: "/img/lp-hero.webp", alt: "完成したレジンアートを前に笑顔の体験者" }}
          shape="wide"
          tags={["室内だから天気を気にしない", "当日予約OK", "1組貸切・4名まで", "5歳からOK"]}
        />
        <Overview
          intro={`雨の日の石垣島でも楽しめる、室内のものづくり体験です。${answerSummary.replace("室内なので雨の日でも楽しめます。", "")}`}
        />
        <Reasons title="雨の日にれじこら工房が選ばれる理由" />
        <Plans />
        <Gallery />
        <Flow />
        <Voices />
        <BookingSection />
        <Faq />
        <ReportsTeaser />
        <Access />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
