"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";

const GTM_ID = "GTM-M9KSPR38";

/**
 * GA4 と Google 広告はどちらも GTM で初期化する。
 * - スタッフ用の管理画面（/admin）では読み込まない（自分たちのアクセスで数字が汚れないように）
 * - 開発中（next dev）は本番の数字に混ざらないよう読み込まず、gtag は dataLayer に積むだけにする
 */
export function Analytics() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  if (process.env.NODE_ENV !== "production") return null;

  return <GoogleTagManager gtmId={GTM_ID} />;
}
