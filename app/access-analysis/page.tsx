import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "れじこら工房アクセス分析",
  description: "れじこら工房のスタッフがサイトの利用状況や検索結果を確認するためのツールです。",
  alternates: { canonical: "/access-analysis" },
  robots: { index: false },
};

export default function AccessAnalysisPage() {
  return (
    <div className="min-h-screen bg-shell text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-16 leading-loose">
        <h1 className="font-serif text-2xl font-semibold md:text-3xl">れじこら工房アクセス分析</h1>
        <p>合同会社itellaが運営する、れじこら工房のスタッフ専用ツールです。石垣島で体験を探す方に必要な情報が届いているか、日々のレポートで確認します。</p>
        <h2 className="text-xl font-semibold">Googleとの連携で確認すること</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Google アナリティクスで、どのページが読まれ、どれくらいの方が予約手続きに進んだかを確認します。</li>
          <li>Search Consoleで、工房のサイトがどんな検索語句で表示され、何回クリックされたかを確認します。</li>
        </ul>
        <p>担当者が工房の管理端末で読み取りを許可して使います。サイトやアカウントの設定を変更する機能はありません。体験のご予約にGoogleへのログインは不要です。</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 underline underline-offset-4">
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/plans">体験プランを見る</Link>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
