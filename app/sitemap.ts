import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllColumns } from "@/lib/columns";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about/", "/columns/", "/faq/", "/reviews/", "/contact/"].map((p) => ({
    url: `${SITE_URL}${p || "/"}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const cols = getAllColumns().map((c) => ({
    url: `${SITE_URL}/columns/${c.slug}/`,
    lastModified: c.updated ?? c.date,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...cols];
}
