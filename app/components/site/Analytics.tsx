"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import Script from "next/script";

const GTM_ID = "GTM-M9KSPR38";
const ADS_ID = "AW-16834960470";

/**
 * 計測タグ（GTM＝GA4、Google広告）。
 * - スタッフ用の管理画面（/admin）では読み込まない（自分たちのアクセスで数字が汚れないように）
 * - 開発中（next dev）は本番の数字に混ざらないよう読み込まず、gtag は dataLayer に積むだけにする
 */
export function Analytics() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  if (process.env.NODE_ENV !== "production") {
    return (
      <Script id="gtag-dev-stub" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); };`}
      </Script>
    );
  }

  return (
    <>
      <GoogleTagManager gtmId={GTM_ID} />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${ADS_ID}');
        `}
      </Script>
    </>
  );
}
