import type { MetadataRoute } from "next";
import { getPayload } from "payload";
import config from "@payload-config";

import { siteConfig } from "@/lib/site";
import { BLOG } from "@/lib/content";
import { liveAds } from "@/lib/ads";
import { PUBLIC_PROFILES } from "@/lib/profiles";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || siteConfig.url;

// Rebuilt at most once an hour instead of on every crawler hit.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config });
  const [profiles, ads] = await Promise.all([
    payload.find({
      collection: "profiles",
      where: PUBLIC_PROFILES,
      select: { slug: true, updatedAt: true },
      depth: 0,
      pagination: false,
    }),
    payload.find({
      collection: "ads",
      where: liveAds(),
      select: { slug: true, updatedAt: true },
      depth: 0,
      pagination: false,
    }),
  ]);

  // Groepen and listings are hidden from navigation and stay out of the sitemap for now.
  const staticRoutes = [
    "",
    "/leden",
    "/oproepen",
    "/blog",
    "/contact",
    "/het-verhaal",
    "/aanmelden",
  ].map((path) => ({ url: `${baseUrl}${path}`, priority: path === "" ? 1 : 0.7 }));

  return [
    ...staticRoutes,
    ...profiles.docs.map((p) => ({
      url: `${baseUrl}/leden/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      priority: 0.6,
    })),
    ...ads.docs.map((a) => ({
      url: `${baseUrl}/oproepen/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      priority: 0.5,
    })),
    ...BLOG.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(b.date),
      priority: 0.5,
    })),
  ];
}
