/**
 * 体験レポート（工房スタッフが書く一次体験の記事）
 *
 * 書き方のルール（AIO = 生成AI検索に引用されやすい形）
 * - 冒頭の summary は「質問 → 1〜2文の答え」。AIはここを抜き出して答えに使う。
 * - 数字（時間・料金・人数）はプラン情報と必ず一致させる。
 * - 当日実際にあったこと（聞かれた質問、迷った点、スタッフが手伝った所）を必ず1つ以上入れる。
 * - 写真はお客様の掲載許諾を取ったものだけ。alt には「何が写っているか」を具体的に書く。
 * - 「【要記入】」を含む文はスタッフの取材メモで置き換える。status: "draft" の間は
 *   一覧に出ず、検索エンジンにも登録されない（URL を直接開けば確認できる）。
 */

export type ReportImage = {
  src: string;
  alt: string;
  caption?: string;
  /** 差し替え予定の仮写真なら true（下書き表示で目印が出る） */
  placeholder?: boolean;
};

export type Report = {
  slug: string;
  status: "draft" | "published";
  /** 記事タイトル（具体的な場面が浮かぶもの） */
  title: string;
  /** 一覧・検索結果用の説明文（120字前後） */
  description: string;
  /** 一覧で使う短いラベル */
  label: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD
  author: { name: string; role: string };
  /** 関連プラン（app/lib/products.ts の id） */
  planId: 1 | 2;
  hero: ReportImage;
  /** 誰が・いつ・どんな状況で来たか（1〜2文） */
  lead: string;
  /** この記事でわかること：質問と短い答え */
  summary: { q: string; a: string }[];
  /** 当日のデータ */
  facts: { label: string; value: string }[];
  /** 写真の比較（元の写真 → 制作途中 → 完成品 など） */
  gallery: ReportImage[];
  /** 当日の流れ */
  timeline: { time: string; title: string; body: string; image?: ReportImage }[];
  /** お客様が実際に聞いた質問 */
  askedOnTheDay: { q: string; a: string };
  /** スタッフのひとこと */
  staffNote: string;
  /** よくある質問（FAQPage 構造化データにもなる） */
  faq: { q: string; a: string }[];
};

export const SITE_URL = "https://resi-cola.com";

export const reports: Report[] = [
  {
    slug: "photo-resin-from-smartphone",
    status: "draft",
    label: "フォトレジン",
    title: "石垣島で撮ったスマホの写真が、フォトレジンになるまで",
    description:
      "石垣島旅行中にスマホで撮った写真を、れじこら工房のフォトレジンアートにした約2時間の記録。写真選びで迷った点、スタッフが手伝った工程、完成品の受け取り方まで工房スタッフがまとめました。",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-10",
    author: { name: "【要記入】スタッフ名", role: "れじこら工房 スタッフ" },
    planId: 2,
    hero: {
      src: "/img/photo_board_3.webp",
      alt: "ハート型の砂のフレームに二人の写真を入れ、周りを青い海と白い波のレジンで仕上げたフォトレジンアート",
      caption: "完成したフォトレジンアート",
    },
    lead:
      "【要記入】例：12月の平日、旅行2日目のご夫婦が雨で海の予定を変えて来てくださいました。使ったのは前日に川平湾で撮ったスマホの写真です。",
    summary: [
      {
        q: "スマホの写真でも作れる？",
        a: "作れます。スマートフォンに入っている写真を工房で印刷して使います。事前にデータを送っていただくこともできます。",
      },
      {
        q: "どれくらい時間がかかる？",
        a: "写真選びとレイアウトを含めて約2時間です。写真選びに迷う方が多いので、来店前に2〜3枚候補を決めておくとスムーズです。",
      },
      {
        q: "料金は？",
        a: "フォトレジンアートは1作品7,500円（税込）です。",
      },
      {
        q: "作品はその日に持ち帰れる？",
        a: "レジンを固める時間が必要なため、お渡しは翌日以降です。ご自宅への配送もできます（送料別途）。",
      },
    ],
    facts: [
      { label: "プラン", value: "フォトレジンアート" },
      { label: "料金", value: "7,500円（税込）" },
      { label: "所要時間", value: "約2時間（写真選び・レイアウトを含む）" },
      { label: "人数", value: "1〜4人" },
      { label: "使った写真", value: "【要記入】例：スマホで撮った旅行中の写真1枚" },
      { label: "受け取り", value: "【要記入】例：翌日に工房で受け取り／配送" },
    ],
    gallery: [
      {
        src: "/photo_board_1.webp",
        alt: "【要差し替え】お客様がスマホで撮った元の写真",
        caption: "元の写真",
        placeholder: true,
      },
      {
        src: "/img/inside.webp",
        alt: "【要差し替え】工房の作業台で砂のフレームを作っている途中の様子",
        caption: "制作途中",
        placeholder: true,
      },
      {
        src: "/img/photo_board_3.webp",
        alt: "ハート型の砂のフレームと海のレジンで仕上げた完成品",
        caption: "完成品",
      },
    ],
    timeline: [
      {
        time: "0分",
        title: "写真を選ぶ",
        body: "【要記入】どの写真で迷ったか、最終的に何を決め手に選んだか。",
      },
      {
        time: "15分",
        title: "デザインとレイアウトを決める",
        body: "【要記入】フレームの形・写真の位置・海の色をどう決めたか。",
      },
      {
        time: "30分",
        title: "海と波を流す",
        body: "【要記入】お客様が自分でやった工程と、スタッフが手伝ったところ。",
        image: {
          src: "/img/inside.webp",
          alt: "【要差し替え】作業台でレジンを流している手元",
          placeholder: true,
        },
      },
      {
        time: "100分",
        title: "仕上げ・受け取り方の相談",
        body: "【要記入】仕上げで何をしたか。受け取りか配送か、帰りの予定との兼ね合い。",
      },
    ],
    askedOnTheDay: {
      q: "【要記入】お客様が当日実際に聞いた質問",
      a: "【要記入】スタッフがどう答えたか",
    },
    staffNote:
      "【要記入】スタッフのひとこと。例：写真は人物が真ん中に大きく写っているものほど、ハートのフレームの中で映えます。",
    faq: [
      {
        q: "写真は印刷して持っていく必要がありますか？",
        a: "いいえ。スマートフォンの写真をそのまま使えます。その場で撮影した写真も使えます。",
      },
      {
        q: "何人まで一緒に体験できますか？",
        a: "1〜4人で体験できます。",
      },
      {
        q: "予約は必要ですか？",
        a: "事前予約をおすすめしています。空きがあれば当日予約もできます。",
      },
    ],
  },
];

export function getPublishedReports() {
  return reports
    .filter((r) => r.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getReport(slug: string) {
  return reports.find((r) => r.slug === slug);
}

export function getReportsForPlan(planId: number) {
  return getPublishedReports().filter((r) => r.planId === planId);
}
