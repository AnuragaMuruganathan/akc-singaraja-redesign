import type { MetadataRoute } from "next";
import { articles, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...articles.map((a) => ({ url: `${site.url}/berita/${a.slug}`, lastModified: a.iso, priority: 0.6 })),
  ];
}
