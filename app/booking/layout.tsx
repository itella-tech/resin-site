import type { Metadata } from "next";
import type { ReactNode } from "react";

// 日時・プランを選択した後の入力画面は検索の入口にしない。
export const metadata: Metadata = { robots: { index: false } };

export default function BookingLayout({ children }: { children: ReactNode }) {
  return children;
}
