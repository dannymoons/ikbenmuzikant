"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";

import type { Ad } from "@/payload-types";
import { profileIdOf } from "@/access";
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

const AD_TYPES = ["zoekt-muzikant", "biedt-aan"] as const;

function parseAdForm(formData: FormData) {
  const get = (key: string) => ((formData.get(key) as string | null) ?? "").trim();
  const type = AD_TYPES.find((t) => t === get("type"));
  const values = {
    title: get("title"),
    instruments: (formData.getAll("instruments") as string[]).filter(Boolean),
    genres: (formData.getAll("genres") as string[]).filter(Boolean),
    city: get("city"),
    region: get("region"),
    description: get("description"),
  };

  const fieldErrors: Record<string, string> = {};
  if (!type) fieldErrors.type = "Kies een type.";
  if (!values.title) fieldErrors.title = "Titel is verplicht.";
  if (values.instruments.length === 0) fieldErrors.instruments = "Kies minimaal één instrument.";
  if (!values.city) fieldErrors.city = "Plaats is verplicht.";
  if (!values.region) fieldErrors.region = "Kies een regio.";
  if (values.description.length < 20)
    fieldErrors.description = "Omschrijving moet minimaal 20 tekens zijn.";

  return { data: { ...values, type: type ?? "zoekt-muzikant" }, fieldErrors };
}

/** Payload runs every ad write as the signed-in member, so access control decides ownership. */
async function asMember() {
  const user = await getCurrentUser();
  if (!user) return null;
  return { payload: await getPayload({ config }), auth: { user, overrideAccess: false as const } };
}

export async function createAd(_prev: AdFormState, formData: FormData): Promise<AdFormState> {
  const session = await asMember();
  if (!session) {
    return { success: false, error: "Je moet ingelogd zijn om een oproep te plaatsen." };
  }

  const profileId = profileIdOf(session.auth.user);
  if (!profileId) {
    return { success: false, error: "Je hebt nog geen profiel. Maak eerst je profiel aan." };
  }

  const { data, fieldErrors } = parseAdForm(formData);
  if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors };

  let ad: Ad;
  try {
    // The Ads collection hook also forces `author` to the session's profile.
    ad = await session.payload.create({
      collection: "ads",
      data: { ...data, active: true, author: profileId },
      ...session.auth,
    });
  } catch (err) {
    console.error("[createAd] error:", err);
    return { success: false, error: "Er ging iets mis bij het plaatsen. Probeer het opnieuw." };
  }

  revalidatePath("/mijn-oproepen");
  redirect(`/oproepen/${ad.slug ?? ad.id}`);
}

export async function updateAd(_prev: AdFormState, formData: FormData): Promise<AdFormState> {
  const session = await asMember();
  if (!session) return { success: false, error: "Je moet ingelogd zijn." };

  const adId = formData.get("adId") as string | null;
  if (!adId) return { success: false, error: "Onbekende oproep." };

  const { data, fieldErrors } = parseAdForm(formData);
  if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors };

  let ad: Ad;
  try {
    ad = await session.payload.update({ collection: "ads", id: adId, data, ...session.auth });
  } catch {
    return { success: false, error: "Je kunt alleen je eigen oproepen bewerken." };
  }

  revalidatePath("/mijn-oproepen");
  revalidatePath(`/oproepen/${ad.slug}`);
  redirect(`/oproepen/${ad.slug ?? ad.id}`);
}

/** Activate or deactivate an ad the current user owns. */
export async function setAdActive(adId: string, active: boolean): Promise<AdActionResult> {
  const session = await asMember();
  if (!session) return { success: false, error: "Je moet ingelogd zijn." };

  try {
    await session.payload.update({ collection: "ads", id: adId, data: { active }, ...session.auth });
    revalidatePath("/mijn-oproepen");
    return { success: true };
  } catch {
    return { success: false, error: "Bijwerken mislukt." };
  }
}

/** Permanently delete an ad the current user owns. */
export async function deleteAd(adId: string): Promise<AdActionResult> {
  const session = await asMember();
  if (!session) return { success: false, error: "Je moet ingelogd zijn." };

  try {
    await session.payload.delete({ collection: "ads", id: adId, ...session.auth });
    revalidatePath("/mijn-oproepen");
    return { success: true };
  } catch {
    return { success: false, error: "Verwijderen mislukt." };
  }
}
