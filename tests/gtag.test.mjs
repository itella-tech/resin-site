// node --experimental-strip-types --test tests/gtag.test.mjs (Node 22.6+)
import assert from "node:assert/strict";
import { test, afterEach } from "node:test";
import { trackBeginBooking, trackReservationComplete, trackPhoneClick, trackPlanComparison } from "../app/lib/gtag.ts";

const plan = { menu_id: "simple-resin", name: "シンプルレジンアート", price: 5000 };
const booking = { reservation_id: "test-id", date: "2026-12-12", time: "13:00:00", number_of_people: 3 };

afterEach(() => { delete globalThis.window; });

test("タグ読み込み前も予約開始、確定、電話をそれぞれ正しい宛先に積む", () => {
  globalThis.window = {};
  trackBeginBooking(plan, { date: booking.date, start_time: booking.time });
  trackReservationComplete(plan, { ...booking, email: "private@example.invalid" });
  trackPhoneClick("hero");

  const queue = window.dataLayer;
  assert.deepEqual(queue.map(args => [args[0], args[1], args[2].send_to]), [
    ["event", "begin_checkout", "G-41H0T9MJSE"],
    ["event", "generate_lead", "G-41H0T9MJSE"],
    ["event", "conversion", "AW-16834960470/MfBxCL7Nn6caENa4xNs-"],
    ["event", "phone_call_click", "G-41H0T9MJSE"],
    ["event", "conversion", "AW-16834960470/t1LuCKHRn6caENa4xNs-"],
  ]);
  assert.equal(queue[1][2].transaction_id, booking.reservation_id);
  assert.equal(queue[2][2].transaction_id, booking.reservation_id);
  assert.equal(queue[1][2].number_of_people, 3);
  assert.equal(queue[1][2].booking_time, "13:00");
  assert.doesNotMatch(JSON.stringify(queue), /private@example/);
});

test("GA4 が例外を投げても広告の送信処理と予約処理は継続できる", () => {
  const sent = [];
  globalThis.window = { gtag(_, name) {
    if (name === "generate_lead") throw new Error("test");
    sent.push(name);
  } };
  trackReservationComplete(plan, booking);
  assert.deepEqual(sent, ["conversion"]);
});

test("プラン比較リンクはGA4だけに1回送信する", () => {
  globalThis.window = {};
  trackPlanComparison();
  assert.deepEqual(window.dataLayer.map(args => [...args]), [
    ["event", "plan_compare_click", { send_to: "G-41H0T9MJSE", link_location: "hero" }],
  ]);
});
