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

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "石垣島のレジンアート体験｜れじこら工房",
    images: [{ url: "/img/ocean_board_1.webp", alt: "砂浜に白波が寄せる海のレジンアート" }],
    description: "本物の砂とレジンで、石垣島の海を一枚のアートに。1組貸切・5歳から・雨の日もOKの室内体験。",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader base="" />
      <main>
        <Hero
          eyebrow="Ishigaki Resin Art Workshop"
          title={
            <>
              石垣島の海を描く
              <br />
              レジンアート体験
            </>
          }
          lead="石垣市平得のれじこら工房で、本物の砂と透明なレジンを使い、旅で見た海を描いてみませんか。海のボードは1作品5,000円、スマホの写真を入れるフォトフレームは7,500円です。"
          image={{ src: "/img/ocean_board_1.webp", alt: "白い波が立つ、透明感のある青い海のレジンアート" }}
          tags={["約1時間30分〜2時間", "1組貸切・4名まで", "5歳からOK", "雨の日OK"]}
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
