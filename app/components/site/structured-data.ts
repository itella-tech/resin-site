import { SITE_NAME, SITE_URL, storeInfo, faqItems, slotTimes } from "@/data/site";
import { products, type Product } from "@/lib/products";

export const BUSINESS_ID = `${SITE_URL}/#business`;

/** 店舗情報。全ページ共通で layout から出す */
export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TouristAttraction"],
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    alternateName: "Resi-cola Studio",
    description:
      "沖縄県石垣市平得のレジンアート体験工房。本物の砂と透明なレジンで、石垣島の海を閉じ込めたアートボードを作れます。各枠1組貸切・雨の日も楽しめる室内体験。",
    url: SITE_URL,
    telephone: "+81-980-82-3522",
    image: [`${SITE_URL}/og-image.png`, `${SITE_URL}${storeInfo.images.interior.src}`],
    logo: `${SITE_URL}/logo.webp`,
    priceRange: "¥5,000〜¥7,500",
    address: {
      "@type": "PostalAddress",
      postalCode: storeInfo.address.postalCode,
      addressRegion: storeInfo.address.region,
      addressLocality: storeInfo.address.locality,
      streetAddress: storeInfo.address.street,
      addressCountry: "JP",
    },
    geo: { "@type": "GeoCoordinates", latitude: storeInfo.geo.lat, longitude: storeInfo.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    hasMap: storeInfo.mapLink,
    sameAs: [storeInfo.instagram],
    isAccessibleForFree: false,
    publicAccess: true,
    touristType: ["カップル", "家族旅行", "子連れ", "雨の日"],
    makesOffer: products.map((p) => ({
      ...planOffer(p),
      itemOffered: service(p),
    })),
  };
}

function planOffer(p: Product) {
  return {
    "@type": "Offer",
    url: `${SITE_URL}/plans/${p.id}`,
    price: p.price,
    priceCurrency: "JPY",
    seller: { "@id": BUSINESS_ID },
  };
}

// 料金は1作品単位。日時ごとの空きは予約画面で確認する。
export function service(p: Product) {
  const url = `${SITE_URL}/plans/${p.id}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: `${p.name}体験`,
    serviceType: "レジンアート体験",
    description: `${p.summary} 所要時間${p.durationLabel}。開始は${slotTimes.join("・")}、各枠1組貸切（4名まで）。対象年齢${p.age}。`,
    image: p.images.map((src) => `${SITE_URL}${src}`),
    provider: { "@id": BUSINESS_ID },
  };
}

export function planLd(p: Product) {
  return {
    "@context": "https://schema.org",
    ...service(p),
    offers: planOffer(p),
  };
}

export function faqLd(items: readonly { question: string; answer: string }[] = faqItems) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
