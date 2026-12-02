// Server-side read model for oproepen (ads).
import { unstable_cache } from "next/cache";
import { getPayload, type Where } from "payload";
import config from "@payload-config";

import type { Ad as AdDoc } from "@/payload-types";
import type { Ad, AdType } from "./content";
import { accentFor, names } from "./profiles";
import { CACHE_TAGS } from "./revalidate";

export function toAd(doc: AdDoc): Ad {
  const author = typeof doc.author === "object" ? doc.author : null;
  return {
    id: doc.id,
    slug: doc.slug ?? doc.id,
    type: doc.type,
    title: doc.title,
    instruments: names(doc.instruments),
    genres: names(doc.genres),
    city: doc.city,
    region: typeof doc.region === "object" ? doc.region.name : "",
    description: doc.description,
    authorSlug: author?.slug ?? "",
    authorName: author?.name ?? "",
    accent: accentFor(doc.id),
    createdAt: doc.createdAt,
  };
}

/** Active and not expired. Expired ads disappear without a cron job. */
export function liveAds(): Where {
  return {
    and: [
      { active: { equals: true } },
      {
        or: [
          { expiresAt: { exists: false } },
          { expiresAt: { greater_than: new Date().toISOString() } },
        ],
      },
    ],
  };
}

async function queryAds(filters: {
  type?: string;
  instrument?: string;
  region?: string;
}): Promise<Ad[]> {
  const where: Where[] = [liveAds()];
  if (filters.type) where.push({ type: { equals: filters.type as AdType } });
  if (filters.instrument) where.push({ "instruments.name": { equals: filters.instrument } });
  if (filters.region) where.push({ "region.name": { equals: filters.region } });

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "ads",
    where: { and: where },
    depth: 1,
    limit: 200,
    sort: "-createdAt",
  });
  return docs.map(toAd);
}

export async function getAdBySlug(slug: string): Promise<Ad | null> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "ads",
    where: { and: [liveAds(), { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  });
  return docs[0] ? toAd(docs[0]) : null;
}

/** Cached per filter combination until an ad changes, or for 10 minutes (expiry). */
export const listAds = unstable_cache(queryAds, ["list-ads"], {
  tags: [CACHE_TAGS.ads],
  revalidate: 600,
});
