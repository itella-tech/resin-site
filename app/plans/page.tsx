import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Plans } from "@/components/site/Plans";
import { Overview } from "@/components/site/Overview";
import { BookingSection } from "@/components/site/BookingSection";
import { StickyCTA } from "@/components/site/StickyCTA";

export const metadata: Metadata = {
  title: "体験プラン一覧｜シンプル・フォトレジンアート",
  description:
    "れじこら工房の体験プラン。シンプルレジンアート（5,000円・約1時間30分）とフォトレジンアート（7,500円・約2時間）。各枠1組貸切・5歳からOK。",
  alternates: { canonical: "/plans" },
};

export default function PlansPage() {
  return (
    <>
      <SiteHeader base="/" hasBooking />
      <main>
        <h1 className="sr-only">れじこら工房の体験プラン一覧</h1>
        <Plans />
        <Overview />
        <BookingSection />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
