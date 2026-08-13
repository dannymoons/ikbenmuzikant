"use server";

import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { getCurrentUser } from "./auth-actions";

export type AdFormState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

export async function createAd(
  _prev: AdFormState,
  formData: FormData
): Promise<AdFormState> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "Je moet ingelogd zijn om een oproep te plaatsen." };
  }

  const type = formData.get("type") as string;
  const title = formData.get("title") as string;
  const instrumentId = (formData.get("instrument") as string) || undefined;
  const genreId = (formData.get("genre") as string) || undefined;
  const city = formData.get("city") as string;
  const regionId = (formData.get("region") as string) || undefined;
  const description = formData.get("description") as string;

  const fieldErrors: Record<string, string> = {};
  if (!type) fieldErrors.type = "Kies een type.";
  if (!title?.trim()) fieldErrors.title = "Titel is verplicht.";
  if (!instrumentId) fieldErrors.instrument = "Kies een instrument.";
  if (!regionId) fieldErrors.region = "Kies een regio.";
  if (!description?.trim() || description.length < 20)
    fieldErrors.description = "Omschrijving moet minimaal 20 tekens zijn.";

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  const payload = await getPayload({ config });

  // Get the user's profile
  const profileId =
    typeof user.profile === "string"
      ? user.profile
      : (user.profile as { id: string } | null)?.id;

  if (!profileId) {
    return { success: false, error: "Je hebt nog geen profiel. Maak eerst je profiel aan." };
  }

  try {
    const ad = await payload.create({
      collection: "ads",
      data: {
        title,
        type: type as "zoekt-muzikant" | "biedt-aan",
        instruments: instrumentId ? [Number(instrumentId)] : [],
        genres: genreId ? [Number(genreId)] : [],
        city,
        region: regionId ? Number(regionId) : undefined,
        description,
        author: Number(profileId),
        active: true,
      },
    });

    // Redirect to the newly created ad
    redirect(`/oproepen/${ad.slug}`);
  } catch (err: unknown) {
    // In Next.js 14+, redirect() throws with err.digest starting with "NEXT_REDIRECT" — rethrow it
    const digest = (err as { digest?: string }).digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) throw err;
    const message = err instanceof Error ? err.message : "Er ging iets mis.";
    return { success: false, error: message };
  }
}
