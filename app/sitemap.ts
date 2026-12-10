import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getPublishedReports } from "@/data/reports";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/plans` },
    { url: `${SITE_URL}/lp` },
    { url: `${SITE_URL}/reports` },
    { url: `${SITE_URL}/tokushoho`, priority: 0.2 },
    ...products.map((p) => ({ url: `${SITE_URL}/plans/${p.id}` })),
    ...getPublishedReports().map((r) => ({
      url: `${SITE_URL}/reports/${r.slug}`,
      lastModified: r.updatedAt,
    })),
  ];
}
