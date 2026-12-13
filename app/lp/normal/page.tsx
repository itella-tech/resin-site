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
  title: "石垣島の思い出づくりに｜海を閉じ込めるレジンアート体験",
  description:
    "石垣島の海の思い出を、本物の砂とレジンで一枚のアートに。1組貸切・約1時間30分〜2時間・5歳からOK。カップル・家族旅行に人気の体験です。",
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
              石垣島の海を、
              <br />
              レジンアートに。
            </>
          }
          lead="エメラルドの浅瀬、白い波、さらさらの砂浜。石垣島で見た海を、本物の砂とレジンで一枚のアートに。カップルにも家族旅行にも人気の体験です。"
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
