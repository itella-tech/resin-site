import { craftGuide } from "@/data/crafts";
import { sanshin } from "@/data/sanshin";
import Link from "next/link";
import { storeInfo } from "@/data/site";
import { products } from "@/lib/products";
import { PhoneLink } from "./PhoneLink";

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-28 pt-14 text-white/80 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">れじこら工房</p>
          <p className="mt-1 font-en italic text-white/60">Resin art workshop in Ishigaki</p>
          <p className="mt-4 text-sm leading-relaxed">
            石垣島・平得のレジンアート体験工房。
            <br />
            本物の砂とレジンで、旅の海を持ち帰る。
          </p>
        </div>
        <address className="not-italic text-sm leading-loose">
          {storeInfo.address.postal} {storeInfo.address.full}
          <br />
          {storeInfo.address.access}
          <br />
          営業時間 {storeInfo.hours}
          <br />
          TEL <PhoneLink location="footer" className="underline-offset-4 hover:underline">{storeInfo.tel}</PhoneLink>
          <br />
          Instagram{" "}
          <a href={storeInfo.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {storeInfo.instagramId}
          </a>
        </address>
        <nav className="grid content-start gap-2 text-sm" aria-label="フッター">
          <Link href="/plans" className="hover:text-white">ものづくり体験の料金・時間・作品例</Link>
          {products.map((p) => (
            <Link key={p.id} href={`/plans/${p.id}`} className="hover:text-white">
              {p.name}
            </Link>
          ))}
          <Link href="/lp" className="hover:text-white">雨の日の石垣島で体験</Link>
          <Link href="/reports" className="hover:text-white">体験レポート</Link>
          <Link href={craftGuide.path} className="hover:text-white">島の読みもの｜雨の日のものづくり体験5選</Link>
          <Link href={sanshin.path} className="hover:text-white">島の読みもの｜工房と三線</Link>
          <Link href="/privacy" className="hover:text-white">プライバシーポリシー</Link>
          <Link href="/tokushoho" className="hover:text-white">特定商取引法に基づく表記</Link>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-5 text-xs text-white/50">© {new Date().getFullYear()} れじこら工房</p>
    </footer>
  );
}
