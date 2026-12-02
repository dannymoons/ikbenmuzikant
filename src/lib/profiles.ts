// Server-side read model for public profiles. One mapping from Payload docs to
// the `Member` shape the UI uses, so pages never keep their own copy.
import { getPayload, type Where } from "payload";
import config from "@payload-config";

import type { Media, Profile } from "@/payload-types";
import type { Member } from "./data";
import { lexicalToText } from "./rich-text";
import { CACHE_TAGS, cached } from "./revalidate";

// A fixed date (not "2 uur geleden") so cached pages never show stale relative times.
const DATE = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric" });

const ACCENTS = [
  "bg-[#fe6f61]",
  "bg-[#2781b3]",
  "bg-[#34c79a]",
  "bg-[#fcb900]",
  "bg-[#fe9f5b]",
  "bg-[#2bb6c0]",
];

/** Stable fallback colour per document, so a profile keeps its colour. */
export function accentFor(id: string): string {
  let sum = 0;
  for (const char of id) sum += char.charCodeAt(0);
  return ACCENTS[sum % ACCENTS.length];
}

/** Names of populated relationships (depth >= 1); ids are skipped. */
export function names(list: Array<string | { name?: string | null }> | null | undefined): string[] {
  return (list ?? []).flatMap((item) => (typeof item === "object" && item?.name ? [item.name] : []));
}

/** Smallest stored image size that fits, falling back to the original. */
export function mediaUrl(
  ref: string | Media | null | undefined,
  size?: "thumbnail" | "card" | "cover"
): string | undefined {
  if (!ref || typeof ref === "string") return undefined;
  return (size && ref.sizes?.[size]?.url) || ref.url || undefined;
}

export type PublicMember = Member & { ownerId: string; listed: boolean };

export function toMember(doc: Profile): Member {
  const region = typeof doc.region === "object" ? doc.region?.name ?? "" : "";

  return {
    id: doc.id,
    slug: doc.slug ?? doc.id,
    name: doc.name,
    type: doc.type,
    gender: doc.gender ?? "anders",
    city: doc.city ?? "",
    region,
    country: doc.country ?? "NL",
    instruments: names(doc.instruments),
    genres: names(doc.genres),
    skills: names(doc.skills),
    experienceYears: doc.experienceYears ?? null,
    isPro: doc.isPro ?? false,
    available: doc.available ?? false,
    tagline: doc.tagline ?? "",
    bio: lexicalToText(doc.bio),
    lookingFor: doc.lookingFor ?? "",
    influences: (doc.influences ?? []).map((i) => i.value),
    videos: (doc.videos ?? []).map(({ title, youtubeId }) => ({ title, youtubeId })),
    socials: (doc.socials ?? []).map(({ label, href }) => ({ label, href })),
    joinedAt: doc.createdAt,
    lastActive: DATE.format(new Date(doc.updatedAt)),
    friendsCount: 0,
    accent: doc.accent || accentFor(doc.id),
    avatar: mediaUrl(doc.avatar, "thumbnail"),
    cover: mediaUrl(doc.cover, "cover"),
  };
}

/** What a visitor may see in lists. Extend here (e.g. inactive members) once. */
export const PUBLIC_PROFILES: Where = { slug: { exists: true } };

/** Profiles shown in lists, counts and the sitemap (see `listed` on Profiles). */
export const LISTED_PROFILES: Where = { and: [PUBLIC_PROFILES, { listed: { equals: true } }] };

export async function getProfileBySlug(slug: string): Promise<PublicMember | null> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "profiles",
    where: { and: [PUBLIC_PROFILES, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  });
  const doc = docs[0];
  if (!doc) return null;
  const ownerId = typeof doc.owner === "object" ? doc.owner?.id ?? "" : doc.owner ?? "";
  return { ...toMember(doc), ownerId, listed: doc.listed ?? false };
}

/**
 * Profiles for lists and cards. Long text is dropped so the directory, which
 * filters in the browser, does not ship every bio.
 */
async function queryProfiles(limit: number): Promise<Member[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "profiles",
    where: LISTED_PROFILES,
    depth: 1,
    limit,
    sort: "-createdAt",
  });
  return docs.map((doc) => ({
    ...toMember(doc),
    bio: "",
    videos: [],
    socials: [],
    influences: [],
  }));
}

async function querySiteStats() {
  const payload = await getPayload({ config });
  const [members, genres, ads, cities] = await Promise.all([
    payload.count({ collection: "profiles", where: LISTED_PROFILES }),
    payload.count({ collection: "genres" }),
    payload.count({ collection: "ads", where: { active: { equals: true } } }),
    payload.findDistinct({ collection: "profiles", field: "city", where: LISTED_PROFILES, limit: 1000 }),
  ]);
  return {
    members: members.totalDocs,
    genres: genres.totalDocs,
    ads: ads.totalDocs,
    cities: cities.values.filter((v) => v.city).length,
  };
}

/** Cached until a profile changes (tag) or for an hour at most. */
export const listProfiles = cached((limit: number = 500) => queryProfiles(limit), "list-profiles", {
  tags: [CACHE_TAGS.profiles],
  revalidate: 3600,
});

export const getSiteStats = cached(querySiteStats, "site-stats", {
  tags: [CACHE_TAGS.profiles, CACHE_TAGS.ads],
  revalidate: 3600,
});
