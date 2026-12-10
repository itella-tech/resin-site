"use client";

import { gtag_report_phone_conversion } from "@/lib/gtag";
import { storeInfo } from "@/data/site";

/** 電話リンク（Google広告の電話コンバージョンを送る） */
export function PhoneLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a href={`tel:${storeInfo.tel}`} className={className} onClick={() => gtag_report_phone_conversion()}>
      {children}
    </a>
  );
}
