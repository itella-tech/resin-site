import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { breadcrumbLd, BUSINESS_ID } from "@/components/site/structured-data";
import { craftGuide } from "@/data/crafts";
import { guides } from "@/data/guides";
import { sanshin } from "@/data/sanshin";
import { SITE_NAME, SITE_URL, workshop } from "@/data/site";
import { products, yen } from "@/lib/products";

const { title, description, path, published } = craftGuide;
const photo = {
  src: "/img/ocean_board_1.webp",
  alt: "青緑の海から砂浜へ、網目のような白波が広がるレジンアートの作品例",
  width: 1400,
  height: 933,
};
const [simple, frame] = products;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: {
    type: "article", title, description, url: path, publishedTime: published,
    images: [{ url: photo.src, alt: photo.alt, width: photo.width, height: photo.height }],
  },
};

const experiences = [
  {
    id: "shisa", name: "漆喰シーサー", place: "TAKE工房", url: "https://takekoubou.com/",
    cost: "1,800円〜", time: "約60分", pickup: "工房に確認",
    heading: "玄関に並べるなら、ふたりで一体ずつ",
    body: <>
      <p>沖縄で魔よけとして親しまれてきたシーサー。旅先でふたりで作るなら、ひとりは口を開けた顔、もうひとりは口を閉じた顔を担当してみてはどうでしょう。並べたとき、どちらが自分の作った顔か、すぐにわかりそうです。</p>
      <p>白保のTAKE工房では、漆喰（しっくい）をこねて形を作り、サンゴや貝殻で飾ります。玄関の棚に置くなら、出発前に棚の奥行きを測っておくと、土台の大きさを選びやすくなります。</p>
      <p>料金は使う貝やサンゴの大きさ、漆喰の量で変わります。お子さんの参加条件や、帰りの飛行機に間に合うように持ち帰れるかは、予約の際にご確認ください。</p>
    </>,
  },
  {
    id: "minsah", name: "八重山みんさー織", place: "あざみ屋 みんさー工芸館", url: "https://minsah.co.jp/experience/",
    cost: "2,000円", time: "30分以内", pickup: "翌々日以降・郵送可",
    heading: "五つと四つの模様に、贈る言葉を添えて",
    body: <>
      <p>八重山のミンサー織りを見かけたら、小さな四角を数えてみてください。五つのまとまりと、四つのまとまり。五つを「いつ」、四つを「よ」と読んで、<a href="https://www.okinawastory.jp/spot/1043">末永い幸せを願う絣（かすり）模様</a>といわれています。</p>
      <div className="flex items-center justify-center gap-5 rounded-2xl bg-sea-deep py-5 text-white" aria-hidden="true">
        <span>いつ</span>
        <span className="grid grid-cols-3 gap-1">{[1, 3, 5, 7, 9].map(n => <span key={n} className="h-3 w-3 bg-white" style={{ gridArea: `${Math.ceil(n / 3)} / ${(n - 1) % 3 + 1}` }} />)}</span>
        <span className="grid grid-cols-2 gap-1">{[1, 2, 3, 4].map(n => <span key={n} className="h-3 w-3 bg-white" />)}</span>
        <span>よ</span>
      </div>
      <p>カップルなら、お互いのためにコースターを一枚ずつ織って、交換するのもおすすめです。「いつの世までも、あなたを愛します」。口にするのが照れくさければ、模様の意味をそっと教えてあげてください。</p>
      <p>みんさー工芸館のコースター体験は小学生から。低学年は保護者の同伴が必要です。色や柄は見本と違うこともあるので、五つと四つの柄を織りたい方は事前に確認を。受け取りは翌々日以降で、国内への郵送は1発送400円です。</p>
    </>,
  },
  {
    id: "pottery", name: "やちむん（陶芸）", place: "川平焼 凜火", url: "https://rinka-ishigaki.com/utsuwa/",
    cost: "3,600円", time: "30〜40分", pickup: "約2か月後に発送",
    heading: "石垣島の土で、大皿一枚か豆皿四枚か",
    body: <>
      <p>沖縄の言葉で焼き物を指す「やちむん」。川平焼 凜火の手びねり体験では、石垣島で採れた山粘土を700g使います。同じ量で、大皿なら一枚、取り皿なら二枚、豆皿なら四枚ほど。家で何を盛りたいかを考えると、作りたい形が見えてきます。</p>
      <p>例えば、島で食べたもずく酢を盛るなら、少し縁を立ち上げた小皿に。マンタやウミガメのスタンプで目印をつけても楽しめます。ひとりで作るのは小学生から。小さなお子さんは大人と一緒に参加できます。</p>
    </>,
  },
  {
    id: "glass", name: "琉球吹きガラス", place: "ガラス工房 PONTE 石垣島店", url: "https://ponte-glass.com/blown-glass/",
    cost: "5,500円／6,000円※", time: "45分〜", pickup: "2日後・発送可",
    heading: "同じ青でも、泡の入れ方を変えてみる",
    body: <>
      <p>PONTEではグラスや小鉢、一輪挿しなどの形を選び、色や模様に加えて、泡を入れる位置まで決められます。ふたりでおそろいのグラスを作るなら、色をそろえて、一方は底に、もう一方は全体に泡を入れてみるのもいいですね。</p>
      <p>小学生以上の参加が推奨されています。時間は1作品45分から、2名なら60分から。ガラスをゆっくり冷ますため、店頭での受け取りは2日後です。</p>
    </>,
  },
  {
    id: "resin", name: "レジンアート", place: "れじこら工房", url: "/plans",
    cost: yen(simple.price) + "〜", time: "90〜120分", pickup: "24時間後から・発送可",
    heading: "ふたりで一枚の海を描く",
    body: <>
      <p>私たちの工房では、本物の砂で浜を作り、海の色を重ね、透明なレジンで白波を立てます。ふたりで一枚を作るなら、ひとりが砂浜の形を決め、もうひとりが海の色を選んでみてください。</p>
      <figure>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 800px) 720px, 94vw" className="h-auto w-full rounded-2xl" />
        <figcaption className="mt-2 text-sm text-ink-soft">本物の砂を敷いた浜辺に、レジンで細かな波の泡を描いた工房の作品例です。</figcaption>
      </figure>
      <p>5歳から参加でき、2人で1作品なら合計で<Link href="/plans/1">海のボード（シンプルレジンアート）</Link>が{yen(simple.price)}、スマホの写真を入れるタイプが{yen(frame.price)}です。サイズは{workshop.size}。{workshop.pickup}{workshop.shipping}</p>
      <p>レジン液の準備を待つ10〜20分は、<Link href={sanshin.path}>工房にある三線</Link>に触れてみるのもおすすめです。</p>
      <p>雨の日に来てくれた小学5年生は、縦でも横でも飾れるように砂浜を斜めにしました。<Link href={sanshin.report}>親子の制作風景と完成作品を見る</Link></p>
    </>,
  },
];

export default function CraftGuide() {
  return (
    <>
      <SiteHeader />
      <JsonLd data={breadcrumbLd([{ name: SITE_NAME, path: "/" }, { name: title, path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: title, description, mainEntityOfPage: SITE_URL + path, image: SITE_URL + photo.src,
        author: { "@id": BUSINESS_ID }, publisher: { "@id": BUSINESS_ID },
        datePublished: published, inLanguage: "ja",
      }} />
      <main className="bg-shell text-ink">
        <article className="mx-auto max-w-3xl px-5 pb-20 pt-8 leading-loose">
          <header>
            <p className="text-sm text-ink-soft"><Link href="/" className="underline">れじこら工房</Link> ／ 島の読みもの　<time dateTime={published}>2026年12月18日</time></p>
            <h1 className="mt-6 font-serif text-[clamp(1.35rem,5.6vw,2.5rem)] font-semibold leading-snug">石垣島のものづくり体験5選<br />雨の日に作れる島のお土産</h1>
            <p className="mt-5">石垣島で雨が降って、海に出る予定がぽっかり空いたら。私たちなら、沖縄や八重山の暮らしに触れられる手仕事をおすすめします。</p>
            <p className="mt-3">ふたりの玄関に飾るシーサーを一体ずつ作る。相手のためにミンサーのコースターを織る。旅から帰って、どこで誰と使うかを想像しながら選んでみませんか。</p>
          </header>
          <section className="mt-10">
            <h2 className="font-serif text-xl font-semibold sm:text-2xl">料金・制作時間・受け取りを比較</h2>
            <p className="my-3 text-sm text-ink-soft">気になる体験を選ぶと、工房の紹介に移動します。料金と時間は紹介するコースの目安で、送料や追加材料費は別です。</p>
            <ul className="divide-y divide-sand rounded-2xl border border-sand bg-white px-4 sm:px-6">
              {experiences.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="grid grid-cols-[1fr_auto] items-center gap-x-2 py-4 leading-relaxed sm:grid-cols-[1fr_16rem_auto] hover:text-sea-deep">
                    <span className="font-semibold text-sea-deep underline underline-offset-4">{item.name}</span>
                    <span className="col-start-1 mt-1 text-sm sm:col-start-2 sm:row-start-1 sm:mt-0">{item.cost} ／ {item.time}</span>
                    <span className="col-start-1 text-sm text-ink-soft sm:col-span-2">受け取り　{item.pickup}</span>
                    <ArrowDown aria-hidden className="col-start-2 row-span-3 row-start-1 h-4 w-4 sm:col-start-3 sm:row-span-2" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">※吹きガラスは2026年12月末まで5,500円、2027年1月1日から6,000円です。各工房の公式案内を2026年12月18日に確認しました。予約前に最新の料金と営業状況をご確認ください。</p>
          </section>
          {experiences.map((item, i) => (
            <section key={item.id} id={item.id} className="mt-12 scroll-mt-24 space-y-4 border-t border-sand pt-7 [&_a]:text-sea-deep [&_a]:underline [&_a]:underline-offset-4">
              <h2 className="font-serif text-xl font-semibold leading-snug sm:text-2xl"><span className="mb-2 block text-base text-sea-deep">0{i + 1}　{item.name}</span>{item.heading}</h2>
              {item.body}
              {item.id === "resin" ? <Link className="inline-block font-semibold" href={item.url}>れじこら工房の2プランを比べて空き状況を見る</Link> :
                <a className="inline-block font-semibold" href={item.url}>{item.place}の公式案内を見る</a>}
            </section>
          ))}
          <section className="mt-12 space-y-4 rounded-3xl bg-linen p-6">
            <h2 className="font-serif text-xl font-semibold">明日、島を離れるなら？</h2>
            <p>例えば今日の13時にレジンアートを作り始めて、明日の午前便で帰る場合、店頭での受け取りには間に合いません。コースターも30分以内で織れますが、受け取れるのは翌々日以降です。帰る日が近ければ、先に配送を頼めるか確認しておくと安心です。</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sea-deep underline underline-offset-4">
              <Link href={guides.family.path}>親子で作るレジンアート</Link>
              <Link href={guides.couples.path}>ふたりで作るレジンアート</Link>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
