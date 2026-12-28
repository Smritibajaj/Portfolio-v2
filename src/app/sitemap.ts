import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.simmybajaj.dev",
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
