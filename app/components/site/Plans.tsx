import { GuideLinks } from "@/components/site/GuideLinks";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Users, Baby } from "lucide-react";
import { products } from "@/lib/products";
import { SectionHeading } from "./Section";

export function Plans() {
  return (
    <section id="plans" className="bg-linen py-16 md:py-24" aria-labelledby="plans-heading">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="plans-heading"
          en="Plans"
          title="えらべる2つのプラン"
          lead="どちらも本物の砂とレジンで作る、石垣島の海のアートボード。各枠1組だけの貸切でご案内します。"
        />
        <div className="grid gap-8 md:grid-cols-2">
          {products.map((p, i) => (
            <article key={p.id} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-sand/60">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={p.images[0]}
                  alt={`${p.name}の作品例`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {i === 1 && (
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-rose">
                    カップル・記念日に人気
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="font-en italic text-rose">{p.en}</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-sea-deep">{p.catch}</p>
                <p className="mt-4 flex items-baseline gap-1 font-serif text-ink">
                  <span className="text-3xl font-semibold">{p.price.toLocaleString()}</span>
                  <span>円</span>
                  <span className="ml-1 text-sm text-ink-soft">／1作品・税込</span>
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm text-ink">
                  <li className="inline-flex items-center gap-1 rounded-full bg-sea-pale px-3 py-1">
                    <Clock className="h-4 w-4 text-sea" aria-hidden />
                    {p.durationLabel}
                  </li>
                  <li className="inline-flex items-center gap-1 rounded-full bg-sea-pale px-3 py-1">
                    <Users className="h-4 w-4 text-sea" aria-hidden />
                    1組貸切・4名まで
                  </li>
                  <li className="inline-flex items-center gap-1 rounded-full bg-sea-pale px-3 py-1">
                    <Baby className="h-4 w-4 text-sea" aria-hidden />
                    {p.age}
                  </li>
                </ul>
                <p className="mt-5 leading-relaxed text-ink-soft">{p.summary}</p>
                <ul className="mt-4 space-y-1 text-sm text-ink">
                  {p.recommend.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-rose" aria-hidden>♡</span>
                      {r}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
                  <a
                    href="#booking"
                    className="flex-1 rounded-full bg-rose px-5 py-3 text-center font-semibold text-white transition hover:bg-rose-deep"
                  >
                    このプランを予約
                  </a>
                  <Link
                    href={`/plans/${p.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-ink/20 px-5 py-3 font-semibold text-ink transition hover:border-ink/40"
                  >
                    <span className="sr-only">{p.name}を</span>くわしく見る
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <GuideLinks />
        <div className="mt-8 text-center">
          <Link href="/plans" className="font-semibold text-sea-deep underline underline-offset-4">
            石垣島のものづくり体験｜作品例・料金・終了時刻を比べる
          </Link>
        </div>
      </div>
    </section>
  );
}
