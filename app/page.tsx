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
              石垣島の海を、
              <br />
              一枚のアートに。
            </>
          }
          lead="本物の砂と、透きとおるレジンでつくる、わたしだけの海。1組だけの貸切だから、はじめての方もお子様連れも、ゆっくり楽しめます。"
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
