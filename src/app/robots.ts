import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || siteConfig.url;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
