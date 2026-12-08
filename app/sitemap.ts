import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllColumns } from "@/lib/columns";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/", "/ko/", "/ko/about/", "/ko/columns/", "/ko/faq/", "/ko/reviews/", "/ko/contact/", "/ko/privacy/",
    "/zh-tw/", "/zh-tw/about/", "/zh-tw/faq/", "/zh-tw/reviews/", "/zh-tw/apply/", "/zh-tw/privacy/",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "/" || p === "/ko/" || p === "/zh-tw/" ? 1 : 0.7,
  }));
  const cols = getAllColumns().map((c) => ({
    url: `${SITE_URL}/ko/columns/${c.slug}/`,
    lastModified: c.updated ?? c.date,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...cols];
}
