"use server";

import { getPayload } from "payload";
import config from "@payload-config";

import type { Profile } from "@/payload-types";
import { getCurrentUser } from "./auth-actions";
import { lexicalToText, textToLexical } from "./rich-text";

export type ProfileData = {
  id: string;
  name: string;
  slug: string;
  type: "individual" | "band";
  gender?: string | null;
  tagline?: string | null;
  bio?: string;
  city?: string | null;
  region?: string | { id: string; name: string } | null;
  country?: string | null;
  experienceYears?: number | null;
  instruments?: Array<string | { id: string; name: string }>;
  genres?: Array<string | { id: string; name: string }>;
  skills?: Array<string | { id: string; name: string }>;
  influences?: Array<{ value: string }>;
  lookingFor?: string | null;
  avatar?: string | { id: string; url?: string } | null;
  cover?: string | { id: string; url?: string } | null;
  videos?: Array<{ title: string; youtubeId: string }>;
  socials?: Array<{ label: string; href: string }>;
  available?: boolean;
  isPro?: boolean;
  owner?: string | { id: string };
};

export type ProfileFormState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

async function getPayloadInstance() {
  return getPayload({ config });
}

type ProfileUpdate = Partial<Omit<Profile, "id" | "createdAt" | "updatedAt">>;

const SAVE_FAILED = "Opslaan mislukt. Probeer het opnieuw.";

function profileIdOf(user: { profile?: string | Profile | null }): string | null {
  const ref = user.profile;
  if (!ref) return null;
  return typeof ref === "string" ? ref : ref.id;
}

/** Updates the signed-in user's own profile, enforced by Profiles access control. */
async function updateOwnProfile(data: ProfileUpdate): Promise<ProfileFormState> {
  const user = await getCurrentUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileId = profileIdOf(user);
  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const payload = await getPayloadInstance();
  try {
    await payload.update({
      collection: "profiles",
      id: profileId,
      data,
      user,
      overrideAccess: false,
    });
    return { success: true };
  } catch {
    return { success: false, error: SAVE_FAILED };
  }
}

function oneOf<T extends string>(value: string | null, allowed: readonly T[]): T | undefined {
  return allowed.includes(value as T) ? (value as T) : undefined;
}

export async function getMyProfile(): Promise<ProfileData | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const profileId = profileIdOf(user);
  if (!profileId) return null;

  const payload = await getPayloadInstance();
  try {
    const profile = await payload.findByID({
      collection: "profiles",
      id: profileId,
      depth: 1,
    });
    return { ...(profile as unknown as ProfileData), bio: lexicalToText(profile.bio) };
  } catch {
    return null;
  }
}

export async function updateProfileBasics(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const get = (key: string) => (formData.get(key) as string | null) ?? "";
  const values = {
    name: get("name"),
    type: get("type"),
    tagline: get("tagline"),
    city: get("city"),
    region: get("region"),
    country: get("country"),
    experienceYears: get("experienceYears"),
    gender: get("gender"),
    available: formData.get("available") === "on" ? "on" : "",
  };

  const type = oneOf(values.type, ["individual", "band"] as const);
  const fieldErrors: Record<string, string> = {};
  if (!values.name.trim()) fieldErrors.name = "Naam is verplicht.";
  if (!type) fieldErrors.type = "Kies een type.";
  if (!values.city.trim()) fieldErrors.city = "Plaats is verplicht.";
  if (Object.keys(fieldErrors).length > 0 || !type) {
    return { success: false, fieldErrors, values };
  }

  const result = await updateOwnProfile({
    name: values.name.trim(),
    type,
    tagline: values.tagline || undefined,
    city: values.city.trim(),
    region: values.region || undefined,
    country: oneOf(values.country, ["NL", "BE"] as const),
    experienceYears: values.experienceYears ? Number(values.experienceYears) : undefined,
    gender: oneOf(values.gender, ["man", "vrouw", "anders"] as const),
    available: values.available === "on",
  });
  return { ...result, values };
}

export async function updateProfileMusic(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const influences = ((formData.get("influences") as string | null) ?? "")
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean)
    .map((value) => ({ value }));

  return updateOwnProfile({
    instruments: formData.getAll("instruments") as string[],
    genres: formData.getAll("genres") as string[],
    skills: formData.getAll("skills") as string[],
    lookingFor: (formData.get("lookingFor") as string | null) || undefined,
    influences,
  });
}

export async function updateProfileBio(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const bio = ((formData.get("bio") as string | null) ?? "").slice(0, 5000);
  return updateOwnProfile({ bio: bio.trim() ? textToLexical(bio) : null });
}

export async function updateProfileMedia(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  let videos: Array<{ title: string; youtubeId: string }> = [];
  let socials: Array<{ label: string; href: string }> = [];

  try {
    videos = JSON.parse((formData.get("videos") as string | null) || "[]");
    socials = JSON.parse((formData.get("socials") as string | null) || "[]");
  } catch {
    return { success: false, error: "Ongeldige media data." };
  }

  return updateOwnProfile({
    videos: videos.map(({ title, youtubeId }) => ({ title, youtubeId })),
    socials: socials.map(({ label, href }) => ({ label, href })),
  });
}

const PHOTO_FIELDS = ["avatar", "cover"] as const;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** Uploads an avatar or cover photo, owned by the member, and links it to their profile. */
export async function uploadProfilePhoto(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getCurrentUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const file = formData.get("file");
  const field = oneOf(formData.get("field") as string | null, PHOTO_FIELDS);
  if (!(file instanceof File) || file.size === 0 || !field) {
    return { success: false, error: "Geen bestand geselecteerd." };
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return { success: false, error: "Bestand mag niet groter zijn dan 5 MB." };
  }

  const payload = await getPayloadInstance();
  let mediaId: string;
  try {
    const media = await payload.create({
      collection: "media",
      data: { alt: user.name ?? "" },
      file: {
        data: Buffer.from(await file.arrayBuffer()),
        mimetype: file.type,
        name: file.name,
        size: file.size,
      },
      user,
      overrideAccess: false,
    });
    mediaId = media.id;
  } catch {
    return { success: false, error: "Upload mislukt. Gebruik een JPG, PNG, WebP of AVIF." };
  }

  return updateOwnProfile({ [field]: mediaId });
}

/**
 * Fetch taxonomy options for the edit form.
 */
export async function getTaxonomyOptions() {
  const payload = await getPayloadInstance();

  const [instruments, genres, skills, regions] = await Promise.all([
    payload.find({ collection: "instruments", limit: 200, sort: "name" }),
    payload.find({ collection: "genres", limit: 200, sort: "name" }),
    payload.find({ collection: "skills", limit: 200, sort: "name" }),
    payload.find({ collection: "regions", limit: 50, sort: "name" }),
  ]);

  return {
    instruments: instruments.docs.map((d) => ({
      id: String(d.id),
      name: d.name as string,
    })),
    genres: genres.docs.map((d) => ({
      id: String(d.id),
      name: d.name as string,
    })),
    skills: skills.docs.map((d) => ({
      id: String(d.id),
      name: d.name as string,
    })),
    regions: regions.docs.map((d) => ({
      id: String(d.id),
      name: d.name as string,
    })),
  };
}
