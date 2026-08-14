"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import { getCurrentUser } from "./auth-actions";

export type AdFormState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

export type AdActionResult = {
  success: boolean;
  error?: string;
};

type ProfileRef = string | { id: string } | null | undefined;

function resolveProfileId(profile: ProfileRef): string | undefined {
  if (!profile) return undefined;
  return typeof profile === "string" ? profile : profile.id;
}

type ParsedAd = {
  type: string;
  title: string;
  instrumentIds: string[];
  genreIds: string[];
  city: string;
  regionId?: string;
  description: string;
};

function parseAdForm(formData: FormData): {
  values: ParsedAd;
  fieldErrors: Record<string, string>;
} {
  const values: ParsedAd = {
    type: formData.get("type") as string,
    title: formData.get("title") as string,
    instrumentIds: (formData.getAll("instruments") as string[]).filter(Boolean),
    genreIds: (formData.getAll("genres") as string[]).filter(Boolean),
    city: formData.get("city") as string,
    regionId: (formData.get("region") as string) || undefined,
    description: formData.get("description") as string,
  };

  const fieldErrors: Record<string, string> = {};
  if (!values.type) fieldErrors.type = "Kies een type.";
  if (!values.title?.trim()) fieldErrors.title = "Titel is verplicht.";
  if (values.instrumentIds.length === 0)
    fieldErrors.instruments = "Kies minimaal één instrument.";
  if (!values.regionId) fieldErrors.region = "Kies een regio.";
  if (!values.description?.trim() || values.description.length < 20)
    fieldErrors.description = "Omschrijving moet minimaal 20 tekens zijn.";

  return { values, fieldErrors };
}

export async function createAd(
  _prev: AdFormState,
  formData: FormData
): Promise<AdFormState> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "Je moet ingelogd zijn om een oproep te plaatsen." };
  }

  const { values, fieldErrors } = parseAdForm(formData);
  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  const payload = await getPayload({ config });

  const profileId = resolveProfileId(user.profile as ProfileRef);
  if (!profileId) {
    return { success: false, error: "Je hebt nog geen profiel. Maak eerst je profiel aan." };
  }

  try {
    const ad = await payload.create({
      collection: "ads",
      data: {
        title: values.title,
        type: values.type as "zoekt-muzikant" | "biedt-aan",
        instruments: values.instrumentIds.map(Number),
        genres: values.genreIds.map(Number),
        city: values.city,
        region: values.regionId ? Number(values.regionId) : undefined,
        description: values.description,
        author: Number(profileId),
        active: true,
      },
    });

    revalidatePath("/mijn-oproepen");
    redirect(`/oproepen/${ad.slug}`);
  } catch (err: unknown) {
    // In Next.js 14+, redirect() throws with err.digest starting with "NEXT_REDIRECT" — rethrow it
    const digest = (err as { digest?: string }).digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) throw err;
    const message = err instanceof Error ? err.message : "Er ging iets mis.";
    return { success: false, error: message };
  }
}

/**
 * Update an existing ad. Only the ad's author may edit it.
 */
export async function updateAd(
  _prev: AdFormState,
  formData: FormData
): Promise<AdFormState> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "Je moet ingelogd zijn." };
  }

  const adId = formData.get("adId") as string;
  if (!adId) return { success: false, error: "Onbekende oproep." };

  const { values, fieldErrors } = parseAdForm(formData);
  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  const payload = await getPayload({ config });
  const profileId = resolveProfileId(user.profile as ProfileRef);

  try {
    const existing = await payload.findByID({
      collection: "ads",
      id: Number(adId),
      depth: 0,
    });
    const authorId =
      typeof existing.author === "object"
        ? (existing.author as { id: string })?.id
        : existing.author;

    if (String(authorId) !== String(profileId)) {
      return { success: false, error: "Je kunt alleen je eigen oproepen bewerken." };
    }

    const ad = await payload.update({
      collection: "ads",
      id: Number(adId),
      data: {
        title: values.title,
        type: values.type as "zoekt-muzikant" | "biedt-aan",
        instruments: values.instrumentIds.map(Number),
        genres: values.genreIds.map(Number),
        city: values.city,
        region: values.regionId ? Number(values.regionId) : undefined,
        description: values.description,
      },
    });

    revalidatePath("/mijn-oproepen");
    revalidatePath(`/oproepen/${ad.slug}`);
    redirect(`/oproepen/${ad.slug}`);
  } catch (err: unknown) {
    const digest = (err as { digest?: string }).digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) throw err;
    const message = err instanceof Error ? err.message : "Er ging iets mis.";
    return { success: false, error: message };
  }
}

/**
 * Verify the current user owns the given ad. Returns the payload instance and
 * ad id when ownership checks out, otherwise an error result.
 */
async function requireAdOwnership(adId: string) {
  const user = await getCurrentUser();
  if (!user) return { error: "Je moet ingelogd zijn." as const };

  const payload = await getPayload({ config });
  const profileId = resolveProfileId(user.profile as ProfileRef);

  const existing = await payload.findByID({
    collection: "ads",
    id: Number(adId),
    depth: 0,
  });
  const authorId =
    typeof existing.author === "object"
      ? (existing.author as { id: string })?.id
      : existing.author;

  if (String(authorId) !== String(profileId)) {
    return { error: "Je kunt alleen je eigen oproepen beheren." as const };
  }

  return { payload };
}

/**
 * Activate or deactivate an ad the current user owns.
 */
export async function setAdActive(
  adId: string,
  active: boolean
): Promise<AdActionResult> {
  const owned = await requireAdOwnership(adId);
  if ("error" in owned) return { success: false, error: owned.error };

  try {
    await owned.payload.update({
      collection: "ads",
      id: Number(adId),
      data: { active },
    });
    revalidatePath("/mijn-oproepen");
    return { success: true };
  } catch {
    return { success: false, error: "Bijwerken mislukt." };
  }
}

/**
 * Permanently delete an ad the current user owns.
 */
export async function deleteAd(adId: string): Promise<AdActionResult> {
  const owned = await requireAdOwnership(adId);
  if ("error" in owned) return { success: false, error: owned.error };

  try {
    await owned.payload.delete({ collection: "ads", id: Number(adId) });
    revalidatePath("/mijn-oproepen");
    return { success: true };
  } catch {
    return { success: false, error: "Verwijderen mislukt." };
  }
}
