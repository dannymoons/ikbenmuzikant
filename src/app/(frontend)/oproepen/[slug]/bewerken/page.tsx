import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth-actions";
import { getTaxonomyOptions } from "@/lib/profile-actions";
import { NewAdForm, type AdInitialValues } from "../../nieuw/new-ad-form";

export const metadata: Metadata = { title: "Oproep bewerken" };

function toId(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "object") return String((value as { id?: unknown }).id ?? "");
  return String(value);
}

export default async function OproepBewerkenPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const profileId =
    typeof user.profile === "string"
      ? user.profile
      : (user.profile as { id?: string } | null)?.id;

  const { getPayload } = await import("payload");
  const config = (await import("@payload-config")).default;
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "ads",
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
  });

  const ad = result.docs[0];
  if (!ad) notFound();

  // Only the author may edit
  if (toId(ad.author) !== String(profileId)) {
    redirect(`/oproepen/${slug}`);
  }

  const taxonomies = await getTaxonomyOptions();

  const initial: AdInitialValues = {
    id: String(ad.id),
    slug: (ad.slug as string) ?? slug,
    type: (ad.type as string) ?? "",
    title: (ad.title as string) ?? "",
    city: (ad.city as string) ?? "",
    regionId: toId(ad.region),
    description: (ad.description as string) ?? "",
    instrumentIds: ((ad.instruments as unknown[]) ?? []).map(toId),
    genreIds: ((ad.genres as unknown[]) ?? []).map(toId),
  };

  return <NewAdForm taxonomies={taxonomies} initial={initial} />;
}
