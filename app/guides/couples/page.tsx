import Image from "next/image";
import Link from "next/link";
import { guides } from "@/data/guides";
import { workshop } from "@/data/site";
import { products, yen } from "@/lib/products";
import { Guide, guideMetadata, PriceExamples } from "../Guide";

const info = guides.couples;
export const metadata = guideMetadata(info);

export default function CouplesGuide() {
  const [simple, photo] = products;
  return (
    <Guide
      info={info}
      heading={<>石垣島でふたりの手作り体験<br />カップルで描く海のアート</>}
      intro={<>石垣島で見た海を、ふたりで一枚のボードに。れじこら工房は各回1組貸切です。2人で1作品なら、海を描くシンプルは{yen(simple.price)}、旅の写真を入れるフォトは{yen(photo.price)}です。</>}
    >
      <section>
        <h2>写真を主役にする？ 海を広く見せる？</h2>
        <p>冒頭の作品例は、写真を左に寄せて右に大きく海を残したもの。ふたりで見た海の色や、波が広がる様子をたっぷり描けます。</p>
        <figure>
          <Image src="/img/couple_board.webp" width={1400} height={933} className="h-auto w-full rounded-2xl" alt="濃い青と白波を背景に、中央のハート形の砂枠にふたりの写真を飾った作品例" />
          <figcaption className="mt-2 text-sm text-ink-soft">中央に写真を置いた作品例。ハート形の砂の縁を白波が囲みます。</figcaption>
        </figure>
        <p>写真はスマホに入れておけば、工房で印刷できます。ハート形に収めるなら、ふたりの顔の周りに少し余白のある写真を選んでみてください。作品サイズは{workshop.size}です。</p>
      </section>
      <section>
        <h2>一緒に1作品、別々に2作品。ふたりの合計は？</h2>
        <PriceExamples rows={[
          ["シンプルを一緒に1作品", simple.price],
          ["フォトを一緒に1作品", photo.price],
          ["シンプルを1人1作品ずつ", simple.price * 2],
          ["シンプルとフォトを各1作品", simple.price + photo.price],
          ["フォトを1人1作品ずつ", photo.price * 2],
        ]} />
        <p className="text-sm">表示は2名分の税込料金です。配送を希望する場合は別途送料がかかります。</p>
        <p>1枚を一緒に飾るなら、ひとりが砂浜の形を決め、もうひとりが海の色を選ぶのも楽しみ方のひとつ。別々に飾るなら、2枚を並べたときに波がつながるように構図を相談してみてください。</p>
      </section>
      <section>
        <h2>予約は1組分で、制作人数は2名</h2>
        <p>一緒に作る場合は備考欄に「2人でフォト1作品」などとご記入ください。{workshop.mixed}</p>
        <p>15時の回なら、<Link href="/plans/1">シンプル</Link>は16時半ごろ、<Link href="/plans/2">フォト</Link>は17時ごろに終了予定です。別々のプランで一緒に帰る場合は、長い方に合わせて次の予定を組むと安心です。</p>
      </section>
    </Guide>
  );
}
