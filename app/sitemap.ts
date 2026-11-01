import type { MetadataRoute } from "next";
import { siteConfig } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/en"].map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.9,
    alternates: {
      languages: {
        fr: `${siteConfig.siteUrl}/`,
        en: `${siteConfig.siteUrl}/en`,
      },
    },
  }));
}
