import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// 静的な robots.txt に付く1年間の immutable キャッシュを避ける。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
