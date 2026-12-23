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

const title = "石垣島のものづくり体験｜2人で作れる海のレジンアート・5,000円〜";
const description = "石垣島で雨の日も楽しめる、5歳からのものづくり体験。海を描くボードは約90分、旅の写真を飾るフォトフレームは約120分。親子やカップルで1作品を一緒に作れます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title,
    images: [{ url: "/img/ocean_board_1.webp", alt: "砂浜に白波が寄せる海のレジンアート" }],
    description,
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
          lead="本物の砂で浜をつくり、好きな青を重ねて白い波を描きます。海のボードは1作品5,000円、スマホの写真を飾るフォトフレームは7,500円。2人で1作品も作れます。"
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
