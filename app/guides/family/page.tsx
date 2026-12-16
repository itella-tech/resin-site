import Image from "next/image";
import Link from "next/link";
import { guides } from "@/data/guides";
import { sanshin } from "@/data/sanshin";
import { workshop } from "@/data/site";
import { products, yen } from "@/lib/products";
import { Guide, guideMetadata, PriceExamples } from "../Guide";

const info = guides.family;
export const metadata = guideMetadata(info);

export default function FamilyGuide() {
  const [simple, photo] = products;
  return (
    <Guide
      info={info}
      heading={<>石垣島で子どもと楽しむ<br />5歳からのものづくり体験</>}
      intro={<>本物の砂で浜を作り、好きな青を重ねて海を描きます。石垣市平得のれじこら工房は、雨の日も過ごせる室内の貸切工房。親子で1作品を作るなら、シンプルは{yen(simple.price)}、{simple.durationLabel}です。</>}
    >
      <section>
        <h2>子どもだけが作るとき、親も人数に入れる？</h2>
        <p>保護者がそばで見学する場合、予約人数は制作するお子さんの分だけです。親子で一緒に手を動かす場合は2名を選びます。料金は作品数で決まります。</p>
        <p>{workshop.children}{workshop.capacity}</p>
        <PriceExamples rows={[
          ["子ども1名がシンプルを1作品、親は見学", simple.price],
          ["親子2名でシンプルを1作品", simple.price],
          ["きょうだい2名がシンプルを1作品ずつ", simple.price * 2],
          ["親子2名で写真入りのフォトを1作品", photo.price],
        ]} />
        <p className="text-sm">合計料金は税込・送料別です。共同制作の場合は備考欄に「親子2人で1作品」とお書きください。</p>
      </section>
      <section>
        <h2>初めての小学5年生が選んだ、斜めの砂浜</h2>
        <p>ある雨の日、工房に来たお子さんは、縦にも横にも飾れるように海岸線を斜めにしました。水色と濃い青の境目でスタッフが筆を動かして見せると、お子さんも色をなじませていきました。</p>
        <figure>
          <Image src="/img/reports/ishigaki-resin-finished-board.webp" alt="斜めに伸びる砂浜と、深い青の海に白波を描いた小学5年生の完成作品" width={1600} height={900} className="h-auto w-full rounded-2xl" />
          <figcaption className="mt-2 text-sm text-ink-soft">冒頭の砂浜が、こんな海に。名前も日付も入れずに仕上げた一枚です。</figcaption>
        </figure>
        <p>レジン液の準備を待つ間には、お母さんと交代で三線を弾くひとときもありました。</p>
        <Link href={sanshin.report}>親子の体験レポートを最初から読む</Link>
      </section>
      <section>
        <h2>お昼ごはんの後に体験するなら</h2>
        <p>13時の回は12時50分に工房へ。海を描く<Link href="/plans/1">シンプル</Link>なら14時半ごろ、家族写真をその場で印刷して飾る<Link href="/plans/2">フォト</Link>なら15時ごろに終了するのが目安です。</p>
        <p>作品は{workshop.size}。翌日の午前中に島を離れるご家族には、配送がおすすめです。</p>
      </section>
    </Guide>
  );
}
