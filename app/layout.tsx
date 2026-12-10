import type { Metadata } from "next";
import { Cormorant_Garamond, Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import "./globals.css";
import { JsonLd } from "@/components/site/JsonLd";
import { localBusinessLd } from "@/components/site/structured-data";
import { SITE_URL } from "@/data/site";

const sans = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-sans",
});
const serif = Shippori_Mincho({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-serif",
});
const en = Cormorant_Garamond({
  weight: ["500"],
  style: ["italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-en",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "石垣島のレジンアート体験｜1組貸切・雨の日もOK｜れじこら工房",
    template: "%s｜れじこら工房",
  },
  description:
    "石垣島・平得のレジンアート体験工房。本物の砂とレジンで石垣島の海を閉じ込めたアートボードを作れます。1作品5,000円〜、約1時間30分〜2時間、各枠1組貸切・5歳から参加OK。雨の日も楽しめる室内体験です。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "れじこら工房",
    images: [{ url: "/og-image.png", width: 764, height: 537, alt: "れじこら工房のレジンアート作品" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo_favicon.png", type: "image/png" }
    ],
    apple: [
      { url: "/logo_favicon.png", type: "image/png" }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable} ${en.variable}`}>
      <body className="font-sans">
        <JsonLd data={localBusinessLd()} />
        {children}
        <GoogleTagManager gtmId="GTM-M9KSPR38" />
        
        {/* Google Ads gtag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-16834960470"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16834960470');
          `}
        </Script>
      </body>
    </html>
  );
}
