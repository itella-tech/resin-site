import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { JsonLd } from "@/components/site/JsonLd";
import { BUSINESS_ID, breadcrumbLd } from "@/components/site/structured-data";
import { SITE_NAME, SITE_URL, workshop } from "@/data/site";
import { sanshin } from "@/data/sanshin";

const { title, path, published } = sanshin;
const description = "石垣島のれじこら工房で、レジン液の準備を待つ10〜20分。三線を手に取った親子の話と、三線おじぃが歌う八重山民謡を楽しめる工房のひとときをご紹介します。";
const portrait = {
  url: "/img/stories/sanshin-ojii.webp",
  width: 1140,
  height: 1642,
  alt: "石垣島の海を描いたレジンアートが並ぶ工房で、三線を弾く三線おじぃ",
};
const photo = "/img/reports/ishigaki-resin-white-wave.webp";
const url = SITE_URL + path;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description, url, publishedTime: published, images: [portrait] },
  twitter: { card: "summary_large_image", title, description, images: [portrait] },
};

export default function SanshinStory() {
  const author = { "@type": "Organization", "@id": BUSINESS_ID, name: SITE_NAME, url: SITE_URL };
  return (
    <>
      <SiteHeader />
      <JsonLd data={breadcrumbLd([{ name: SITE_NAME, path: "/" }, { name: title, path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: title,
        description, image: [SITE_URL + portrait.url, SITE_URL + photo], mainEntityOfPage: url, datePublished: published,
        author, publisher: author, inLanguage: "ja",
      }} />
      <main className="bg-shell text-ink">
        <article className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
          <p className="text-sm font-semibold tracking-widest text-sea-deep">島の読みもの</p>
          <h1 className="mt-4 font-serif text-[clamp(1.5rem,6vw,2.5rem)] font-semibold leading-snug">なぜレジンアート工房に<wbr />三線があるのか</h1>
          <p className="mt-4 text-sm text-ink-soft">文・{SITE_NAME}　<time dateTime={published}>2026年12月14日</time></p>
          <figure className="mx-auto mt-8 max-w-md">
            <Image
              src={portrait.url}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(max-width: 488px) calc(100vw - 40px), 448px"
              priority
              className="aspect-[4/5] h-auto w-full rounded-2xl object-cover"
              style={{ objectPosition: "50% 68%" }}
            />
            <figcaption className="mt-2 text-center text-sm text-ink-soft">れじこら工房の三線おじぃ</figcaption>
          </figure>
          <div className="mt-9 space-y-5 leading-loose">
            <p>海の色を塗り終えて、いよいよ白い波をつくる。その前に、少しだけ手を休める時間があります。</p>
            <p>れじこら工房では、{sanshin.wait}その間も、少しでも楽しんでいただきたい。そんな思いから、工房に三線（さんしん）を置いています。</p>
            <h2 className="pt-4 font-serif text-2xl font-semibold">弾いてみる。おじぃの歌を聴く。</h2>
            <p>三線を手に取って、簡単な曲を弾いてみませんか。聴くほうがお好きなら、三線おじぃが歌う八重山の民謡に耳を傾けて過ごすこともできます。</p>
            <p>工房には、スタッフが作った初心者向けの譜面があります。横に読むものと、縦に読むものの2種類です。</p>
            <h2 className="pt-4 font-serif text-2xl font-semibold">お母さんは三線、お子さんは海の仕上げ</h2>
            <p>ある日、小学5年生のお子さんとお母さんが工房に来てくれました。先に三線を手にしたのはお母さん。交代で弦をはじいたお子さんが、こんなことを言いました。</p>
            <blockquote className="rounded-2xl bg-sea-pale px-6 py-5 font-serif text-xl leading-relaxed">「わかんないけど、音が鳴るのが楽しい」</blockquote>
            <p>お母さんに次の曲を勧めると、お子さんに向かって「あなたがメインだから」。やがて、お母さんは三線に、お子さんは海の仕上げに、それぞれ夢中になっていました。</p>
            <figure>
              <Image src={photo} width={960} height={640} sizes="(max-width: 768px) 100vw, 728px" alt="青い海と砂浜の境目に白いレジンを広げる様子" className="h-auto w-full rounded-2xl" />
              <figcaption className="mt-2 text-sm text-ink-soft">三線を弾いたあと、いよいよ波づくり。この日の作品に白い波を立てていきます。</figcaption>
            </figure>
            <Link className="block text-sea-deep underline underline-offset-4" href={sanshin.report + "#sanshin"}>親子の体験レポートで、三線と波づくりの場面を読む</Link>
          </div>
          <aside className="mt-12 rounded-3xl bg-linen p-6 leading-loose">
            <h2 className="font-semibold">旅の予定を立てる方へ</h2>
            <p className="my-3">三線を楽しむのは体験の途中です。{workshop.pickup}{workshop.shipping}</p>
            <Link className="text-sea-deep underline underline-offset-4" href="/plans#times">体験の開始・終了時刻と料金を見る</Link>
          </aside>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
