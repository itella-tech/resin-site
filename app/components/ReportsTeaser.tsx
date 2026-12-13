import Image from "next/image";
import Link from "next/link";
import { getPublishedReports } from "@/data/reports";

/** 公開済みの体験レポートがあるときだけ表示する導線 */
export function ReportsTeaser() {
  const reports = getPublishedReports().slice(0, 2);
  if (reports.length === 0) return null;
  return (
    <section className="bg-[#F6EFE6] py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <p className="text-center font-en text-lg italic text-rose">Journal</p>
        <h2 className="mt-1 text-center font-serif text-[1.7rem] font-semibold text-ink md:text-4xl mb-3">体験レポート</h2>
        <p className="text-center text-gray-600 mb-10">スタッフが記録した、実際の体験の一日</p>
        <div className={reports.length === 1 ? "mx-auto max-w-lg" : "grid gap-6 md:grid-cols-2"}>
          {reports.map((r) => (
            <Link key={r.slug} href={`/reports/${r.slug}`} className="group block rounded-[1.75rem] bg-white p-3 shadow-sm ring-1 ring-[#E9DCC8]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                <Image src={r.hero.src} alt={r.hero.alt} fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover" />
              </div>
              <p className="mt-3 px-1 font-bold text-[#26434C] group-hover:underline">{r.title}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/reports" className="inline-block rounded-full border border-[#26434C] px-6 py-2 font-semibold text-[#26434C] hover:bg-[#26434C] hover:text-white">
            レポートをすべて見る
          </Link>
        </div>
      </div>
    </section>
  );
}
