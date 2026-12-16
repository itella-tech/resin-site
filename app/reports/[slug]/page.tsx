import { guides } from "@/data/guides";
import { sanshin } from "@/data/sanshin";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS_ID, service } from "@/components/site/structured-data";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { products } from "@/lib/products";
import { SITE_URL, getReport, reports, type ReportImage } from "@/data/reports";
import { T, formatDate, serif } from "../ui";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return reports.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const report = getReport(slug);
  if (!report) return { title: "体験レポートが見つかりません" };
  const url = `${SITE_URL}/reports/${report.slug}`;
  return {
    title: `${report.title}｜体験レポート`,
    description: report.description,
    alternates: { canonical: url },
    ...(report.status === "draft" ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "article",
      url,
      title: report.title,
      description: report.description,
      images: [`${SITE_URL}${report.hero.src}`],
      publishedTime: report.publishedAt,
      modifiedTime: report.updatedAt,
    },
  };
}

function Photo({
  img,
  className,
  sizes,
  priority,
}: {
  img: ReportImage;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#E9DCC8]">
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        {img.placeholder && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950">
            仮写真・要差し替え
          </span>
        )}
      </div>
      {img.caption && (
        <figcaption className="mt-2 text-center text-sm text-[#26434C]/70">{img.caption}</figcaption>
      )}
    </figure>
  );
}

export default async function ReportPage({ params }: Props) {
  const { slug } = await params;
  const report = getReport(slug);
  if (!report) notFound();

  const plan = products.find((p) => p.id === report.planId)!;
  const isDraft = report.status === "draft";
  const url = `${SITE_URL}/reports/${report.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: report.title,
      description: report.description,
      image: [`${SITE_URL}${report.hero.src}`],
      datePublished: report.publishedAt,
      dateModified: report.updatedAt,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: report.author.name, jobTitle: report.author.role },
      publisher: { "@id": BUSINESS_ID },
      about: service(plan),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [...report.summary, ...report.faq].map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "れじこら工房", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "体験レポート", item: `${SITE_URL}/reports` },
        { "@type": "ListItem", position: 3, name: report.title, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6EFE6] text-[#26434C]">
      {!isDraft && (
        <JsonLd data={jsonLd} />
      )}
      {isDraft && (
        <div className="bg-amber-300 px-4 py-2 text-center text-sm font-semibold text-amber-950">
          下書きプレビュー：一覧と検索エンジンには表示されていません。黄色の部分を取材メモで置き換えて status を
          &quot;published&quot; にすると公開されます。
        </div>
      )}
      <SiteHeader />

      <main>
        {/* Hero */}
        <article>
          <div className="mx-auto max-w-3xl px-5 pt-8 md:pt-14">
            <nav aria-label="パンくず" className="mb-5 text-xs text-[#26434C]/60">
              <Link href="/" className="hover:underline">ホーム</Link>
              <span className="mx-2">/</span>
              <Link href="/reports" className="hover:underline">体験レポート</Link>
            </nav>
            <p className="mb-3 inline-block rounded-full bg-[#E3F1EF] px-3 py-1 text-xs font-bold tracking-wider text-[#2A6B72]">
              体験レポート ・ {report.label}
            </p>
            <h1 className={`${serif.className} text-3xl font-bold leading-snug text-[#26434C] md:text-[2.6rem] md:leading-tight`}>
              {report.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#26434C]/70">
              <span>
                文・<T>{report.author.name}</T>（{report.author.role}）
              </span>
              <time dateTime={report.publishedAt}>{formatDate(report.publishedAt)} 公開</time>
              {report.updatedAt !== report.publishedAt && (
                <time dateTime={report.updatedAt}>{formatDate(report.updatedAt)} 更新</time>
              )}
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-5xl px-5">
            <Photo img={report.hero} sizes="(max-width: 1024px) 100vw, 1024px" priority />
          </div>

          <div className="mx-auto max-w-3xl px-5">
            <p className="mt-10 text-lg leading-loose">
              <T>{report.lead}</T>
            </p>

            {/* 答えを先に：AIが引用しやすい要約 */}
            <section aria-labelledby="summary" className="mt-10 rounded-3xl border border-[#E9DCC8] bg-white p-6 md:p-8">
              <h2 id="summary" className={`${serif.className} mb-5 text-xl font-bold text-[#26434C]`}>
                この記事でわかること
              </h2>
              <dl className="space-y-5">
                {report.summary.map((s) => (
                  <div key={s.q} className="grid gap-1 md:grid-cols-[11rem_1fr] md:gap-4">
                    <dt className="font-bold text-[#2A6B72]">{s.q}</dt>
                    <dd className="leading-relaxed">{s.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 当日のデータ */}
            <section aria-labelledby="facts" className="mt-12">
              <h2 id="facts" className={`${serif.className} mb-4 text-2xl font-bold text-[#26434C]`}>
                この日の体験データ
              </h2>
              <table className="w-full overflow-hidden rounded-2xl text-left text-sm md:text-base">
                <tbody>
                  {report.facts.map((f, i) => (
                    <tr key={f.label} className={i % 2 === 0 ? "bg-[#F6EFE6]" : "bg-[#F6EFE6]"}>
                      <th scope="row" className="w-32 px-4 py-3 font-semibold text-[#26434C] md:w-40">
                        {f.label}
                      </th>
                      <td className="px-4 py-3">
                        <T>{f.value}</T>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          {/* 写真の比較 */}
          <section aria-labelledby="gallery" className="mt-14 bg-[#26434C] py-12 text-white">
            <div className="mx-auto max-w-5xl px-5">
              <h2 id="gallery" className={`${serif.className} mb-6 text-2xl font-bold`}>
                {report.galleryTitle ?? "写真が作品になるまで"}
              </h2>
              <div className="grid gap-6 md:grid-cols-3 [&_figcaption]:text-white/80">
                {report.gallery.map((img, i) => (
                  <div key={img.src + i} className="relative">
                    <span className="absolute -top-3 left-3 z-10 rounded-full bg-[#D9826F] px-3 py-0.5 text-xs font-bold text-[#26434C]">
                      {i + 1}
                    </span>
                    <Photo img={img} sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-3xl px-5">
            {/* 当日の流れ */}
            <section aria-labelledby="timeline" className="mt-14">
              <h2 id="timeline" className={`${serif.className} mb-8 text-2xl font-bold text-[#26434C]`}>
                当日の流れ
              </h2>
              <ol className="relative border-l-2 border-dashed border-[#F7E3DC] pl-8">
                {report.timeline.map((step) => (
                  <li key={step.title} id={step.anchor} className="relative mb-10 scroll-mt-24 last:mb-0">
                    <span className="absolute -left-[2.85rem] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#3A8A92] text-[11px] font-bold text-white ring-4 ring-[#F6EFE6]">
                      {step.time}
                    </span>
                    <h3 className="text-lg font-bold text-[#26434C]">{step.title}</h3>
                    <p className="mt-2 leading-loose">
                      <T>{step.body}</T>
                    </p>
                    {step.anchor === "sanshin" && (
                      <Link href={sanshin.path} className="mt-3 block text-sea-deep underline underline-offset-4">{sanshin.title}</Link>
                    )}
                    {step.image && (
                      <Photo img={step.image} className="mt-4" sizes="(max-width: 768px) 100vw, 640px" />
                    )}
                  </li>
                ))}
              </ol>
            </section>

            {/* 実際に聞かれた質問 */}
            <section aria-labelledby="asked" className="mt-14 rounded-3xl bg-[#E3F1EF] p-6 md:p-8">
              <h2 id="asked" className="mb-4 text-sm font-bold tracking-wider text-[#2A6B72]">
                この日、お客様に聞かれたこと
              </h2>
              <p className={`${serif.className} text-xl font-bold leading-relaxed text-[#26434C]`}>
                「<T>{report.askedOnTheDay.q}</T>」
              </p>
              <p className="mt-4 leading-loose">
                <T>{report.askedOnTheDay.a}</T>
              </p>
            </section>

            {/* スタッフのひとこと */}
            <section aria-labelledby="staff" className="mt-10 flex gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#D9826F] text-xl">
                🐚
              </div>
              <div>
                <h2 id="staff" className="text-sm font-bold text-[#26434C]">
                  スタッフのひとこと
                </h2>
                <p className="mt-1 leading-loose">
                  <T>{report.staffNote}</T>
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section aria-labelledby="faq" className="mt-14">
              <h2 id="faq" className={`${serif.className} mb-4 text-2xl font-bold text-[#26434C]`}>
                よくある質問
              </h2>
              <div className="divide-y divide-[#E9DCC8] border-y border-[#E9DCC8]">
                {report.faq.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[#26434C]">
                      {f.q}
                      <span className="ml-4 text-[#3A8A92] transition group-open:rotate-45">＋</span>
                    </summary>
                    <p className="mt-3 leading-loose">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </article>

        {`/reports/${report.slug}` === sanshin.report && (
          <p className="mx-auto mt-10 max-w-3xl px-5">
            <Link href={guides.family.path} className="font-semibold text-sea-deep underline underline-offset-4">
              親子で作る場合の料金と見学・同伴の案内を見る
            </Link>
          </p>
        )}
        {/* CTA */}
        <section className="mx-auto my-16 max-w-3xl px-5">
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#E9DCC8] md:flex">
            <div className="relative aspect-[3/2] md:aspect-auto md:w-2/5">
              <Image src={plan.images[0]} alt={plan.title} fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover" />
            </div>
            <div className="p-6 md:w-3/5 md:p-8">
              <p className="text-xs font-bold tracking-wider text-[#2A6B72]">この記事のプラン</p>
              <h2 className={`${serif.className} mt-2 text-xl font-bold leading-snug text-[#26434C]`}>
                {plan.title}
              </h2>
              <p className="mt-3 text-2xl font-bold text-[#26434C]">
                ¥{plan.price.toLocaleString()}
                <span className="ml-1 text-sm font-normal">（税込）</span>
              </p>
              <Link
                href={`/plans/${plan.id}`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#3A8A92] px-6 py-3 font-bold text-white transition hover:bg-[#2A6B72]"
              >
                空き状況・予約方法を見る →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
