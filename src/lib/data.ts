// UI types and filter options for members. Data comes from Payload (src/lib/profiles.ts).

import {
  SEED_INSTRUMENTS,
  SEED_GENRES,
  SEED_REGIONS,
} from "./taxonomy-constants";

export type MusicianType = "individual" | "band";
export type Gender = "man" | "vrouw" | "anders";

export type Member = {
  id: string;
  slug: string;
  name: string;
  type: MusicianType;
  gender: Gender;
  city: string;
  region: string;
  country: "NL" | "BE";
  instruments: string[];
  genres: string[];
  /** Null when the member did not fill it in. */
  experienceYears: number | null;
  isPro: boolean;
  available: boolean;
  tagline: string;
  bio: string;
  skills: string[];
  lookingFor: string;
  influences: string[];
  videos: { title: string; youtubeId: string }[];
  socials: { label: string; href: string }[];
  joinedAt: string;
  lastActive: string;
  friendsCount: number;
  accent: string;
  avatar?: string;
  cover?: string;
};

export const INSTRUMENTS = SEED_INSTRUMENTS;
export const GENRES = SEED_GENRES;
export const REGIONS = SEED_REGIONS;

export const EXPERIENCE_OPTIONS = [
  { label: "Beginner (0-2 jaar)", value: "0-2", min: 0, max: 2 },
  { label: "Gevorderd (3-5 jaar)", value: "3-5", min: 3, max: 5 },
  { label: "Ervaren (6-10 jaar)", value: "6-10", min: 6, max: 10 },
  { label: "Pro (10+ jaar)", value: "10+", min: 10, max: 99 },
] as const;

export const GENDER_OPTIONS: { label: string; value: Gender }[] = [
  { label: "Man", value: "man" },
  { label: "Vrouw", value: "vrouw" },
  { label: "Anders", value: "anders" },
];

export const TYPE_OPTIONS: { label: string; value: MusicianType }[] = [
  { label: "Individuele muzikant", value: "individual" },
  { label: "Band / groep", value: "band" },
];

/** "Utrecht · Utrecht", or just the part that is filled in. */
export function placeLabel(member: Pick<Member, "city" | "region">): string {
  return [member.city, member.region].filter(Boolean).join(" · ");
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function experienceLabel(years: number | null): string | null {
  if (years == null) return null;
  if (years <= 2) return "Beginner";
  if (years <= 5) return "Gevorderd";
  if (years <= 10) return "Ervaren";
  return "Pro";
}
