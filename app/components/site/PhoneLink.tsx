"use client";

import { trackPhoneClick } from "@/lib/gtag";
import { storeInfo } from "@/data/site";

/** 電話リンク（GA4 の phone_call_click と Google広告の電話コンバージョンを送る）。location はどのボタンかの目印 */
export function PhoneLink({
  className,
  children,
  location,
}: {
  className?: string;
  children: React.ReactNode;
  location: string;
}) {
  return (
    <a href={`tel:${storeInfo.tel}`} className={className} onClick={() => trackPhoneClick(location)}>
      {children}
    </a>
  );
}
