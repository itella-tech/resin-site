import { craftGuide } from "@/data/crafts";
import { guides } from "@/data/guides";
import { sanshin } from "@/data/sanshin";
import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getPublishedReports } from "@/data/reports";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const workshopUpdated = "2026-12-13";
  return [
    { url: SITE_URL, lastModified: "2026-12-23", priority: 1 },
    { url: `${SITE_URL}/plans`, lastModified: "2026-12-18" },
    { url: SITE_URL + craftGuide.path, lastModified: craftGuide.published },
    ...Object.values(guides).map((guide) => ({
      url: SITE_URL + guide.path,
      lastModified: guide.path === "/guides/family" ? "2026-12-24" : "2026-12-16",
    })),
    { url: `${SITE_URL}/lp`, lastModified: "2026-12-18" },
    { url: `${SITE_URL}/reports` },
    { url: SITE_URL + sanshin.path, lastModified: sanshin.published },
    { url: `${SITE_URL}/privacy`, lastModified: "2026-12-17", priority: 0.2 },
    { url: `${SITE_URL}/tokushoho`, lastModified: workshopUpdated, priority: 0.2 },
    ...products.map((p) => ({ url: `${SITE_URL}/plans/${p.id}`, lastModified: p.id === 1 ? "2026-12-21" : "2026-12-18" })),
    ...getPublishedReports().map((r) => ({
      url: `${SITE_URL}/reports/${r.slug}`,
      lastModified: r.updatedAt,
    })),
  ];
}
