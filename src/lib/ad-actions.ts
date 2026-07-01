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
  const instrument = formData.get("instrument") as string;
  const genre = formData.get("genre") as string;
  const city = formData.get("city") as string;
  const region = formData.get("region") as string;
  const description = formData.get("description") as string;

  const fieldErrors: Record<string, string> = {};
  if (!type) fieldErrors.type = "Kies een type.";
  if (!title?.trim()) fieldErrors.title = "Titel is verplicht.";
  if (!description?.trim() || description.length < 20)
    fieldErrors.description = "Omschrijving moet minimaal 20 tekens zijn.";

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  const payload = await getPayload({ config });

  // Resolve instrument to taxonomy ID
  let instrumentId: string | undefined;
  if (instrument) {
    const found = await payload.find({
      collection: "instruments",
      where: { name: { equals: instrument } },
      limit: 1,
    });
    instrumentId = found.docs[0]?.id?.toString();
  }

  // Resolve genre to taxonomy ID
  let genreId: string | undefined;
  if (genre) {
    const found = await payload.find({
      collection: "genres",
      where: { name: { equals: genre } },
      limit: 1,
    });
    genreId = found.docs[0]?.id?.toString();
  }

  // Resolve region to taxonomy ID
  let regionId: string | undefined;
  if (region) {
    const found = await payload.find({
      collection: "regions",
      where: { name: { equals: region } },
      limit: 1,
    });
    regionId = found.docs[0]?.id?.toString();
  }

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
        instruments: instrumentId ? [instrumentId] : [],
        genres: genreId ? [genreId] : [],
        city,
        region: regionId || undefined,
        description,
        author: profileId,
        active: true,
      },
    });

    // Redirect to the newly created ad
    redirect(`/oproepen/${ad.slug}`);
  } catch (err: unknown) {
    // redirect() throws a special error — rethrow it
    if (err instanceof Error && err.message === "NEXT_REDIRECT") throw err;
    const message = err instanceof Error ? err.message : "Er ging iets mis.";
    return { success: false, error: message };
  }
}
