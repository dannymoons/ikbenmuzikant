import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { MEMBERS } from "@/lib/data";
import { LISTINGS, BLOG, LISTING_TYPE_META } from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/leden",
    "/groepen",
    "/oproepen",
    "/listings",
    "/blog",
    "/contact",
    "/het-verhaal",
    "/aanmelden",
    "/inloggen",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const memberRoutes = MEMBERS.map((m) => ({
    url: `${baseUrl}/profile/${m.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const listingTypeRoutes = Object.keys(LISTING_TYPE_META).map((type) => ({
    url: `${baseUrl}/listings/${type}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const listingRoutes = LISTINGS.map((l) => ({
    url: `${baseUrl}/listings/${l.type}/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const blogRoutes = BLOG.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(b.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...memberRoutes,
    ...listingTypeRoutes,
    ...listingRoutes,
    ...blogRoutes,
  ];
}
