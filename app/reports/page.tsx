import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SITE_URL, getPublishedReports } from "@/data/reports";
import { formatDate, serif } from "./ui";

export const metadata: Metadata = {
  title: "体験レポート｜石垣島のレジンアート体験の記録",
  description:
    "石垣島のれじこら工房で、実際のお客様がどんなふうにレジンアートを作ったかをスタッフが記録した体験レポート。所要時間、写真選び、子ども連れ、雨の日の過ごし方まで。",
  alternates: { canonical: `${SITE_URL}/reports` },
};

export default function ReportsIndex() {
  const list = getPublishedReports();

  return (
    <div className="min-h-screen bg-[#F6EFE6] text-[#26434C]">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <p className="text-xs font-bold tracking-[0.2em] text-[#2A6B72]">WORKSHOP REPORTS</p>
        <h1 className={`${serif.className} mt-2 text-3xl font-bold text-[#26434C] md:text-4xl`}>
          体験レポート
        </h1>
        <p className="mt-4 max-w-2xl leading-loose">
          工房スタッフが、実際の体験の日に見たこと・聞かれたことを記録しています。
          どんな写真を選んだか、どこで迷ったか、どの工程を手伝ったか。来店前のイメージづくりにどうぞ。
        </p>

        {list.length === 0 ? (
          <p className="mt-12 rounded-2xl bg-white p-8 text-center text-[#26434C]/70 ring-1 ring-[#E9DCC8]">
            レポートは準備中です。
          </p>
        ) : (
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {list.map((r) => (
              <li key={r.slug}>
                <Link href={`/reports/${r.slug}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#E9DCC8]">
                    <Image
                      src={r.hero.src}
                      alt={r.hero.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#2A6B72]">
                      {r.label}
                    </span>
                  </div>
                  <h2
                    className={`${serif.className} mt-4 text-xl font-bold leading-snug text-[#26434C] group-hover:underline`}
                  >
                    {r.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#26434C]/80">{r.description}</p>
                  <time dateTime={r.publishedAt} className="mt-2 block text-xs text-[#26434C]/60">
                    {formatDate(r.publishedAt)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
