import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ReportsTeaser } from "@/components/ReportsTeaser";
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

/** 広告用LP。内容はトップとほぼ同じなので正規URLはトップに寄せる */
export const metadata: Metadata = {
  title: "石垣島のものづくり体験｜2人で作れる海のレジンアート",
  description:
    "親子やカップルで1作品を一緒に作れる石垣島の貸切工房。海のボードは1作品5,000円、旅の写真を飾るフォトフレームは7,500円。5歳から参加でき、旅行最終日は配送も選べます。",
  alternates: { canonical: "/" },
};

export default function NormalLP() {
  return (
    <>
      <SiteHeader base="" />
      <main>
        <Hero
          eyebrow="Make a memory of Ishigaki"
          title={
            <>
              石垣島の海を描く
              <br />
              レジンアート体験
            </>
          }
          lead="本物の砂で浜をつくり、好きな青を重ねて白い波を描きます。親子やカップルで1作品を一緒に作れる、石垣島のものづくり体験です。"
          image={{ src: "/img/lp-hero2.webp", alt: "完成したフォトレジンアートを見せる体験者たち" }}
          shape="wide"
          tags={["約1時間30分〜2時間", "1組貸切・4名まで", "5歳からOK", "当日予約OK"]}
        />
        <Overview />
        <Plans />
        <Reasons />
        <Gallery />
        <Flow />
        <Voices />
        <ReportsTeaser />
        <BookingSection />
        <Faq />
        <Access />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
