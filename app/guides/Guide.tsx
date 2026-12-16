import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingSection } from "@/components/site/BookingSection";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickyCTA } from "@/components/site/StickyCTA";
import { breadcrumbLd, BUSINESS_ID } from "@/components/site/structured-data";
import { guides } from "@/data/guides";
import { SITE_NAME, SITE_URL, workshop } from "@/data/site";
import { yen } from "@/lib/products";

type GuideInfo = (typeof guides)[keyof typeof guides];

export function guideMetadata({ title, description, path, image, alt }: GuideInfo): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: image, alt }] },
  };
}

export function PriceExamples({ rows }: { rows: [string, number][] }) {
  return (
    <dl className="divide-y divide-sand rounded-2xl bg-white px-5">
      {rows.map(([label, price]) => (
        <div key={label} className="flex items-center justify-between gap-3 py-4">
          <dt>{label}</dt>
          <dd className="shrink-0 text-lg font-semibold tabular-nums">{yen(price)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Guide({ info, heading, intro, children }: {
  info: GuideInfo;
  heading: React.ReactNode;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader base="/" hasBooking />
      <JsonLd data={breadcrumbLd([
        { name: SITE_NAME, path: "/" },
        { name: "体験プラン", path: "/plans" },
        { name: info.label, path: info.path },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage",
        url: SITE_URL + info.path, name: info.title, description: info.description,
        image: SITE_URL + info.image, publisher: { "@id": BUSINESS_ID }, inLanguage: "ja",
      }} />
      <main className="bg-shell text-ink">
        <div className="mx-auto max-w-4xl px-5 pt-7">
          <nav aria-label="パンくず" className="text-xs leading-loose text-ink-soft sm:text-sm">
            <Link href="/">トップ</Link> ／ <Link href="/plans">体験プラン</Link> ／ {info.label}
          </nav>
          <div className="mt-7 grid items-center gap-6 md:grid-cols-2">
            <div>
              <h1 className="font-serif text-[clamp(1.25rem,6vw,1.875rem)] font-semibold leading-snug">{heading}</h1>
              <p className="mt-4 leading-loose">{intro}</p>
              <a href="#booking" className="mt-5 inline-block rounded-full bg-rose px-6 py-3 font-bold text-white hover:bg-rose-deep">空き状況を見る</a>
            </div>
            <Image src={info.image} alt={info.alt} width={900} height={600} priority sizes="(min-width: 768px) 420px, 94vw" className="h-auto w-full rounded-2xl" />
          </div>
          <div className="mx-auto mt-12 max-w-3xl space-y-12 leading-loose [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_section]:space-y-4 [&_a]:text-sea-deep [&_a]:underline [&_a]:underline-offset-4">
            {children}
            <section className="rounded-3xl bg-linen p-6">
              <h2>旅行最終日は配送で</h2>
              <p>{workshop.pickup}{workshop.shipping}</p>
              <p>{workshop.parking}{workshop.drive}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/plans#times">開始・終了時刻を比べる</Link>
                <Link href="/#access">地図と行き方を見る</Link>
              </div>
            </section>
          </div>
        </div>
        <BookingSection />
      </main>
      <SiteFooter />
      <StickyCTA />
    </>
  );
}
