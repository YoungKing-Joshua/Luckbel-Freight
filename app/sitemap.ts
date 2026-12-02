import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = nav.map((item) => ({
    url: new URL(item.href, site.url).toString(),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.7,
  }));
  return [
    ...pages,
    { url: new URL("/privacy", site.url).toString(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
