import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

import { allDocs } from "content-collections";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url },
    ...allDocs.map((doc) => ({
      url: `${siteConfig.url}/docs/${doc.slugs.join("/")}`,
    })),
  ];
}
