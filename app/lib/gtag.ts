/**
 * 計測（GA4・Google広告）の送信をここに集める。
 *
 * - GA4（G-41H0T9MJSE）は GTM（GTM-M9KSPR38）の Google タグで読み込まれる。
 * - Google広告（AW-16834960470）も同じ GTM コンテナで読み込まれる。
 * 既定の送信先に依存せず、イベントごとに send_to を指定する。
 *
 * イベント名は GA4 の推奨イベントに合わせている。
 *   begin_checkout : 日時を選んでお客様情報の入力に進んだ
 *   generate_lead  : 予約が確定した（GA4 でキーイベントに設定する）
 *   phone_call_click: 電話リンクをタップした（GA4 でキーイベントに設定する）
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag: (command: string, ...args: unknown[]) => void;
  }
}

const GA4_ID = "G-41H0T9MJSE";
const ADS_ID = "AW-16834960470";
const ADS_LABEL_RESERVATION = "MfBxCL7Nn6caENa4xNs-";
const ADS_LABEL_PHONE = "t1LuCKHRn6caENa4xNs-";

function sendEvent(name: string, params: Record<string, unknown>) {
  try {
    gtag("event", name, params);
  } catch {
    // 計測タグの例外で予約処理や確認メールを止めない。
    console.warn("計測イベントを送信できませんでした", name);
  }
}

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") {
    // タグの読み込み前でも取りこぼさないよう、公式スニペットと同じ gtag を先に用意する
    // （gtag.js は配列ではなく arguments オブジェクトを命令として読む）
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag(...(args as [string, ...unknown[]]));
}

type Plan = { menu_id: string; name: string; price: number };

const item = (plan: Plan, quantity = 1) => ({
  item_id: plan.menu_id,
  item_name: plan.name,
  price: plan.price,
  quantity,
});

/** 日時を選んで、お客様情報の入力に進んだとき */
export function trackBeginBooking(plan: Plan, slot: { date: string; start_time: string }) {
  sendEvent("begin_checkout", {
    send_to: GA4_ID,
    currency: "JPY",
    value: plan.price,
    items: [item(plan)],
    booking_date: slot.date,
    booking_time: slot.start_time.slice(0, 5),
  });
}

/** 予約が確定したとき（GA4 のキーイベント＋Google広告の予約コンバージョン） */
export function trackReservationComplete(
  plan: Plan,
  r: { reservation_id?: string; date: string; time: string; number_of_people: number }
) {
  sendEvent("generate_lead", {
    send_to: GA4_ID,
    currency: "JPY",
    value: plan.price,
    lead_source: "web_booking",
    transaction_id: r.reservation_id,
    items: [item(plan)],
    plan_name: plan.name,
    booking_date: r.date,
    booking_time: r.time.slice(0, 5),
    number_of_people: r.number_of_people,
  });
  sendEvent("conversion", {
    send_to: `${ADS_ID}/${ADS_LABEL_RESERVATION}`,
    value: plan.price,
    currency: "JPY",
    // 同じ予約の二重計上を広告側で防ぐ
    transaction_id: r.reservation_id,
  });
}

/** 電話リンクをタップしたとき。location はどのボタンかを表す（hero / sticky など） */
export function trackPhoneClick(location: string) {
  sendEvent("phone_call_click", { send_to: GA4_ID, link_location: location });
  sendEvent("conversion", {
    send_to: `${ADS_ID}/${ADS_LABEL_PHONE}`,
    value: 1.0,
    currency: "JPY",
  });
}

/** ページ冒頭からプラン比較に進んだ回数。予約・広告の成果には含めない。 */
export function trackPlanComparison() {
  sendEvent("plan_compare_click", { send_to: GA4_ID, link_location: "hero" });
}
