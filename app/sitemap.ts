import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://arnavkumar.dev",
      lastModified: new Date(),
    },
  ];
}
