/**
 * サイト全体で使う「事実」の一元管理。
 * ページ本文・概要表・FAQ・構造化データ（JSON-LD）はすべてここから作るので、
 * 料金や時間を変えるときはこのファイルだけ直せば全ページがそろう。
 */

export const SITE_URL = "https://resi-cola.com";
export const SITE_NAME = "れじこら工房";

export const storeInfo = {
  name: SITE_NAME,
  address: {
    postal: "〒907-0003",
    postalCode: "907-0003",
    region: "沖縄県",
    locality: "石垣市",
    street: "平得346 OK商店",
    full: "沖縄県石垣市平得346 OK商店",
    access: "平得東バス停から徒歩3分",
  },
  geo: { lat: 24.3380513, lng: 124.1774608 },
  hours: "10:00 - 18:00",
  tel: "0980-82-3522",
  instagram: "https://www.instagram.com/resi_cola/",
  instagramId: "@resi_cola",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3635.242290674521!2d124.1774608!3d24.3380513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34600a98cd9743af%3A0x16931829c48aa27f!2z77yv77yr5ZWG5bqX!5e0!3m2!1sja!2sjp!4v1735368321873!5m2!1sja!2sjp",
  mapLink: "https://www.google.com/maps/search/?api=1&query=%E3%82%8C%E3%81%98%E3%81%93%E3%82%89%E5%B7%A5%E6%88%BF+%E7%9F%B3%E5%9E%A3%E5%B8%82%E5%B9%B3%E5%BE%97346",
  images: {
    interior: { src: "/img/inside.webp", alt: "れじこら工房の店内。明るい窓辺に作業台が並ぶ" },
    exterior: { src: "/img/outside.webp", alt: "れじこら工房が入るOK商店の外観" },
  },
} as const;

const shippingFee = 500;

export const workshop = {
  shippingFee,
  size: "20cm × 30cm",
  pickup: "レジンを乾かすため、当日はお持ち帰りいただけません。工房での受け取りは制作の24時間後からです。",
  shipping: `ご自宅への送料は${shippingFee}円です。体験の2日後を目安に発送します。`,
  capacity: "各枠1組貸切で、制作は4名までです。見学の人数制限はありません。",
  children: "制作は5歳から。5歳未満のお子様も同伴できます。",
  sameDay: "Web予約の最終枠は15:00開始です。15:00以降の当日予約は16:00までにお電話でご相談ください。",
  drive: "石垣港離島ターミナルから車で約10分、新石垣空港から車で約20分です。交通状況により前後します。",
  parking: "店舗の隣に駐車場があります（2台分）。",
  mixed: "同じグループで両プランを選べます。Web予約ではどちらか一方を選び、備考欄に各プランの作品数をご記入ください。",
} as const;

export const slotTimes = ["10:00", "13:00", "15:00"] as const;

/** 冒頭で「何の店か」を一文で答える。AI検索の引用元になりやすい位置に置く */
export const answerSummary =
  "れじこら工房は、沖縄県石垣市平得にあるレジンアートの体験工房です。本物の砂と透明なレジンで、石垣島の海を閉じ込めたアートボードを作れます。料金は1作品5,000円から、所要時間は約1時間30分〜2時間。開始は10:00・13:00・15:00の1日3枠で、各枠1組貸切（4名まで）、5歳以上のお子様から参加できます。室内なので雨の日でも楽しめます。";

export const facts: { label: string; value: string }[] = [
  { label: "体験内容", value: "石垣島の海をテーマにしたレジンアートボード作り（シンプル／フォトの2プラン）" },
  { label: "料金", value: "シンプルレジンアート 5,000円／フォトレジンアート 7,500円（いずれも1作品あたり・税込）" },
  { label: "作品サイズ", value: `${workshop.size}（2人で1作品を一緒に作れます）` },
  { label: "所要時間", value: "シンプル 約1時間30分／フォト 約2時間（写真選び・レイアウトを含む）" },
  { label: "開始時刻", value: "10:00／13:00／15:00 の1日3枠" },
  { label: "定員", value: workshop.capacity },
  { label: "対象年齢", value: workshop.children },
  { label: "予約", value: workshop.sameDay },
  { label: "支払い", value: "体験終了後に現金またはクレジットカードでお支払い" },
  { label: "作品の受け取り", value: `${workshop.pickup}${workshop.shipping}` },
  { label: "場所", value: `${storeInfo.address.full}（${storeInfo.address.access}）` },
];

export const reasons = [
  {
    title: "1組だけの貸切",
    body: "各枠1組様だけのご案内。ほかのお客様を気にせず、おしゃべりしながらゆっくり作れます。",
    en: "Private",
  },
  {
    title: "はじめてでも、きれいに",
    body: "砂浜づくりから波の仕上げまで、スタッフが隣でお手伝い。不器用さんでも透明感のある海に仕上がります。",
    en: "Beginner friendly",
  },
  {
    title: "雨の日も、思い出づくり",
    body: "室内の工房なので天気に左右されません。旅程の空いた時間や、急な雨の日の予定にぴったりです。",
    en: "Rainy day",
  },
  {
    title: "当日予約・見学OK",
    body: "空きがあれば当日でもご予約いただけます。体験しない方もそばで見学できます。",
    en: "Same day",
  },
] as const;

export const flowSteps = [
  {
    title: "受付・準備",
    body: "店舗で受付をして、エプロンをつけたら準備完了。開始は10:00・13:00・15:00です。",
    image: "/img/step-step1.webp",
  },
  {
    title: "デザインを決める",
    body: "どんな海にしたいかをスタッフと相談。フォトプランはスマホの写真を選んで、その場で印刷します。",
    image: "/img/step-step2.webp",
  },
  {
    title: "砂浜をつくる",
    body: "本物の砂を敷いて、さらさらとした砂浜の質感をつくります。",
    image: "/img/step-step3.webp",
  },
  {
    title: "海と空を描く",
    body: "絵の具で海のグラデーションや空を描いて、自分だけの景色に。",
    image: "/img/step-step4.webp",
  },
  {
    title: "レジンで波を仕上げる",
    body: "透明なレジンを流して白い波を立たせます。光にきらめく、透明感のある仕上がりに。",
    image: "/img/step-step5.webp",
  },
] as const;

export const gallery = [
  { src: "/img/ocean_board_1.webp", alt: "白い波が立つ青い海のレジンアート（アップ）" },
  { src: "/img/photo_board_2.webp", alt: "ハートの砂枠に写真を入れたフォトレジンアート" },
  { src: "/img/couple_board.webp", alt: "カップルの写真を入れた濃い青の海のフォトレジンアート" },
  { src: "/img/ocean_board.webp", alt: "横長の海と砂浜のシンプルレジンアート" },
  { src: "/img/photo_board_3.webp", alt: "鮮やかな青い海とハート型の写真フレームのレジンアート" },
  { src: "/img/couple_board2.webp", alt: "エメラルドグリーンの海とハートのフォトレジンアート" },
] as const;

export const reviews = [
  {
    text: "初めてのレジンアート体験でした！教えて下さった方は島の方で優しく丁寧に教えてくださり、みんなと話しながら楽しく作品作りに取り組めました。好きな写真を使って作品を作れたのも良かったです。あっという間の時間を過ごさせていただきました。作品が届くのを楽しみにしています！",
  },
  {
    text: "初めてのレジンアート体験でしたが、丁寧にゆっくり教えてもらえたおかげで、大きな失敗もなく、最後までスムーズに体験できました。私のイメージや要望を聞いて、アドバイスもくれたのでとても満足のいく作品ができました！駐車場があったのも、助かりました。作品が出来上がって、家に飾るのがとても楽しみです！素敵な体験をありがとうございました！",
  },
  {
    text: "初めは不安でしたが、講師の方が優しく丁寧に教えてくださったので、とても楽しく作品を作ることができました。自分の好きな写真を使って世界に一つだけのオリジナル作品が作れるのが魅力的です。また参加したいと思います！",
  },
] as const;

export const faqItems = [
  {
    id: "difference",
    question: "シンプルレジンアートとフォトレジンアートの違いは？",
    answer:
      "シンプルレジンアート（5,000円・約1時間30分）は、砂浜・海・空を自由に描いて仕上げるアートボードです。フォトレジンアート（7,500円・約2時間）は、お気に入りの写真をハートなどの砂のフレームに入れて、海のアートと組み合わせたフォトフレームを作ります。",
  },
  {
    id: "share",
    question: "親子やカップルで1作品を一緒に作れますか？",
    answer: `はい。2人で1作品を作れます。作品サイズは${workshop.size}です。料金は1作品あたりシンプル5,000円、フォト7,500円（税込）です。`,
  },
  {
    id: "mixed",
    question: "家族で別々のプランを予約できますか？",
    answer: workshop.mixed,
  },
  {
    id: "duration",
    question: "所要時間はどのくらいですか？",
    answer:
      "シンプルレジンアートは約1時間30分、フォトレジンアートは写真選びやレイアウトを含めて約2時間です。デザインによって多少前後します。",
  },
  {
    id: "slots",
    question: "何時から体験できますか？何名まで参加できますか？",
    answer:
      "開始時刻は10:00・13:00・15:00の1日3枠です。各枠は1組様の貸切で、4名様までご参加いただけます。",
  },
  {
    id: "reservation",
    question: "当日予約は何時までですか？",
    answer:
      `空きがあれば当日も体験できます。${workshop.sameDay} 電話番号は${storeInfo.tel}です。`,
  },
  {
    id: "kids",
    question: "子どもでも参加できますか？",
    answer:
      `${workshop.children} 初めてのお子様には、砂浜や海を描くシンプルレジンアートがおすすめです。`,
  },
  {
    id: "rain",
    question: "雨の日でも体験できますか？",
    answer: "はい。室内の工房で行うため、雨の日や風の強い日でも天気を気にせず体験できます。",
  },
  {
    id: "pickup",
    question: "旅行最終日でも体験できますか？ 作品の受け取り方法は？",
    answer:
      `はい。旅行最終日は配送をご利用ください。${workshop.shipping}${workshop.pickup}`,
  },
  {
    id: "photo",
    question: "フォトレジンアートの写真はどう用意すればいいですか？",
    answer:
      "スマートフォンの写真で大丈夫です。その場で撮った写真も使えます。事前にデータをお送りいただければ、印刷の準備をしておきます。",
  },
  {
    id: "payment",
    question: "支払い方法は？",
    answer: "体験終了後に、現金またはクレジットカードでお支払いいただけます。",
  },
  {
    id: "companion",
    question: "体験しない家族や友人も一緒に行けますか？",
    answer: `はい。${workshop.capacity}`,
  },
  {
    id: "access",
    question: "空港や離島ターミナルから車で何分ですか？ 駐車場は何台分ありますか？",
    answer: `${workshop.drive}${workshop.parking}`,
  },
] as const;
