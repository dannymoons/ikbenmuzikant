"use server";

import { getPayload } from "payload";
import { cookies } from "next/headers";
import config from "@payload-config";

export type ProfileData = {
  id: string;
  name: string;
  slug: string;
  type: "individual" | "band";
  gender?: string | null;
  tagline?: string | null;
  bio?: unknown;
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

const COOKIE_PREFIX = "payload";

async function getPayloadInstance() {
  return getPayload({ config });
}

async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(`${COOKIE_PREFIX}-token`)?.value;
  if (!token) return null;

  const payload = await getPayloadInstance();
  try {
    const { user } = await payload.auth({
      headers: new Headers({ Authorization: `JWT ${token}` }),
    });
    return user;
  } catch {
    return null;
  }
}

export async function getMyProfile(): Promise<ProfileData | null> {
  const user = await getAuthenticatedUser();
  if (!user) return null;

  const payload = await getPayloadInstance();

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;

  if (!profileId) return null;

  try {
    const profile = await payload.findByID({
      collection: "profiles",
      id: Number(profileId),
      depth: 1,
    });
    return profile as unknown as ProfileData;
  } catch {
    return null;
  }
}

export async function updateProfileBasics(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getAuthenticatedUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;

  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const name = formData.get("name") as string;
  const type = formData.get("type") as string;
  const tagline = formData.get("tagline") as string;
  const city = formData.get("city") as string;
  const region = formData.get("region") as string;
  const country = formData.get("country") as string;
  const experienceYears = formData.get("experienceYears") as string;
  const gender = formData.get("gender") as string;
  const available = formData.get("available") === "on";

  const fieldErrors: Record<string, string> = {};
  if (!name?.trim()) fieldErrors.name = "Naam is verplicht.";
  if (!type) fieldErrors.type = "Kies een type.";
  if (!city?.trim()) fieldErrors.city = "Plaats is verplicht.";

  const values = {
    name: name ?? "",
    type: type ?? "",
    tagline: tagline ?? "",
    city: city ?? "",
    region: region ?? "",
    country: country ?? "",
    experienceYears: experienceYears ?? "",
    gender: gender ?? "",
    available: available ? "on" : "",
  };

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors, values };
  }

  const payload = await getPayloadInstance();

  try {
    await payload.update({
      collection: "profiles",
      id: Number(profileId),
      overrideAccess: true,
      data: {
        name,
        type: type as "individual" | "band",
        tagline: tagline || undefined,
        city,
        region: region ? Number(region) : undefined,
        country: country || undefined,
        experienceYears: experienceYears ? Number(experienceYears) : undefined,
        gender: gender || undefined,
        available,
      },
    });
    return { success: true, values };
  } catch (err) {
    return {
      success: false,
      error: "Opslaan mislukt. Probeer het opnieuw.",
      values,
    };
  }
}

export async function updateProfileMusic(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getAuthenticatedUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;

  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const instrumentIds = formData.getAll("instruments") as string[];
  const genreIds = formData.getAll("genres") as string[];
  const skillIds = formData.getAll("skills") as string[];
  const lookingFor = formData.get("lookingFor") as string;
  const influencesRaw = formData.get("influences") as string;

  const influences = influencesRaw
    ? influencesRaw
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean)
        .map((value) => ({ value }))
    : [];

  const payload = await getPayloadInstance();

  try {
    await payload.update({
      collection: "profiles",
      id: Number(profileId),
      overrideAccess: true,
      data: {
        instruments: instrumentIds.length ? instrumentIds.map(Number) : [],
        genres: genreIds.length ? genreIds.map(Number) : [],
        skills: skillIds.length ? skillIds.map(Number) : [],
        lookingFor: lookingFor || undefined,
        influences,
      },
    });
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: "Opslaan mislukt. Probeer het opnieuw.",
    };
  }
}

export async function updateProfileBio(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getAuthenticatedUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;

  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const bio = formData.get("bio") as string;

  const payload = await getPayloadInstance();

  try {
    await payload.update({
      collection: "profiles",
      id: Number(profileId),
      overrideAccess: true,
      data: {
        bio: bio || undefined,
      },
    });
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: "Opslaan mislukt. Probeer het opnieuw.",
    };
  }
}

export async function updateProfileMedia(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getAuthenticatedUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;

  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const videosRaw = formData.get("videos") as string;
  const socialsRaw = formData.get("socials") as string;

  let videos: Array<{ title: string; youtubeId: string }> = [];
  let socials: Array<{ label: string; href: string }> = [];

  try {
    if (videosRaw) videos = JSON.parse(videosRaw);
    if (socialsRaw) socials = JSON.parse(socialsRaw);
  } catch {
    return { success: false, error: "Ongeldige media data." };
  }

  const payload = await getPayloadInstance();

  try {
    await payload.update({
      collection: "profiles",
      id: Number(profileId),
      overrideAccess: true,
      data: {
        videos,
        socials,
      },
    });
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: "Opslaan mislukt. Probeer het opnieuw.",
    };
  }
}

/**
 * Upload an avatar or cover photo by posting to Payload's /api/media endpoint,
 * then linking the returned media document to the profile.
 */
export async function uploadProfilePhoto(
  _prev: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const user = await getAuthenticatedUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const profileRef = (user as Record<string, unknown>).profile;
  const profileId =
    typeof profileRef === "string"
      ? profileRef
      : (profileRef as { id?: string } | null)?.id;
  if (!profileId) return { success: false, error: "Geen profiel gevonden." };

  const file = formData.get("file") as File | null;
  const field = formData.get("field") as "avatar" | "cover" | null;
  if (!file || !field) return { success: false, error: "Geen bestand geselecteerd." };
  if (file.size > 5 * 1024 * 1024)
    return { success: false, error: "Bestand mag niet groter zijn dan 5 MB." };

  const cookieStore = await cookies();
  const token = cookieStore.get(`${COOKIE_PREFIX}-token`)?.value;

  const upload = new FormData();
  upload.append("file", file);

  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

  const res = await fetch(`${serverUrl}/api/media`, {
    method: "POST",
    headers: { Authorization: `JWT ${token}` },
    body: upload,
  });

  if (!res.ok) {
    return { success: false, error: "Upload mislukt. Probeer het opnieuw." };
  }

  const { doc } = (await res.json()) as { doc: { id: string } };
  const payload = await getPayloadInstance();

  try {
    await payload.update({
      collection: "profiles",
      id: Number(profileId),
      overrideAccess: true,
      data: { [field]: Number(doc.id) },
    });
    return { success: true };
  } catch {
    return { success: false, error: "Profiel bijwerken mislukt." };
  }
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
