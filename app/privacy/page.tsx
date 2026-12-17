import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "れじこら工房のご予約、ウェブサイトおよび工房用のアクセス分析で扱う情報とお問い合わせ窓口をご案内します。",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-shell text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-3xl space-y-9 px-5 py-14 leading-loose [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold">
        <header>
          <h1 className="mb-5 font-serif text-2xl font-semibold md:text-3xl">プライバシーポリシー</h1>
          <p>合同会社itellaは、れじこら工房の予約受付とウェブサイトの運営にあたり、次のように情報を取り扱います。</p>
        </header>
        <section>
          <h2>体験のご予約とお問い合わせ</h2>
          <p>お名前、メールアドレス、電話番号、体験日時、プラン、人数、ご要望などを、予約の管理、確認メールの送信、日程変更やお問い合わせへの対応に使います。作品の発送をご希望の場合は、お届け先を配送のために使います。</p>
          <p>サイトの運用と予約情報の保管にはCloudflare、メール送信にはResendを利用します。発送時には配送に必要な情報を配送事業者に伝えます。</p>
        </section>
        <section>
          <h2>サイトの利用状況と広告の計測</h2>
          <p>サイト改善と広告効果の確認のため、Google タグ マネージャーを通じてGoogle アナリティクスとGoogle 広告を利用します。Cookieなどを通じて、閲覧ページ、流入元、端末情報、予約手続きの進行状況、電話リンクのクリックなどがGoogleに送信されることがあります。</p>
          <p>Cookieはブラウザの設定で制限できます。詳しくは<a href="https://policies.google.com/technologies/partner-sites?hl=ja">Googleによる情報の利用</a>と<a href="https://tools.google.com/dlpage/gaoptout?hl=ja">アナリティクスの無効化方法</a>をご覧ください。</p>
        </section>
        <section id="google-data">
          <h2>れじこら工房アクセス分析</h2>
          <p><Link href="/access-analysis">工房スタッフ用の分析ツール</Link>は、担当者の許可を得てGoogle アナリティクスとSearch Consoleから工房サイトの利用状況、予約関連イベント、検索語句、表示回数、クリック数、掲載順位などを読み取ります。ご予約のお客様にGoogleアカウントの連携を求めることはありません。</p>
          <p>取得した集計値は、工房内でのレポート作成、予約件数との照合、サイト改善に使います。集計と要約にはAIを利用する作業環境（T3 Code・OpenAI）を使用し、レポートは作業履歴に残ります。予約者のお名前や連絡先はこのレポートに含めません。</p>
          <p>認証情報は工房の管理端末で保管します。担当者は<a href="https://myaccount.google.com/connections">Googleアカウントの接続設定</a>でアクセスを取り消せます。取り消し後もすでに作成したレポートは残るため、削除をご希望の場合は下記までご連絡ください。</p>
        </section>
        <section>
          <h2>情報の管理とお問い合わせ</h2>
          <p>情報へのアクセスは業務上必要な範囲に限定します。利用目的や法令上の保存義務に照らして不要になった情報は削除します。情報の開示、訂正、利用停止、削除のご相談は、必要に応じてご本人であることを確認のうえ対応します。</p>
          <address className="mt-4 not-italic">
            合同会社itella（れじこら工房）<br />
            info<span>@</span>itella.tech<br />
            <Link href="/tokushoho">所在地・代表者・電話番号</Link>
          </address>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
