import type { Metadata } from "next";

import { MEMBERS, type Member } from "@/lib/data";
import { MembersDirectory } from "@/components/members-directory";

export const metadata: Metadata = {
  title: "Alle leden — vind muzikanten in jouw regio",
  description:
    "Zoek en filter muzikanten op instrument, genre, ervaring, locatie en meer. Vind je muzikale match in Nederland en België.",
};

async function getPayloadProfiles(): Promise<Member[]> {
  try {
    const { getPayload } = await import("payload");
    const config = (await import("@payload-config")).default;
    const payload = await getPayload({ config });

    const result = await payload.find({
      collection: "profiles",
      limit: 200,
      depth: 1,
      sort: "-createdAt",
    });

    return result.docs.map((doc) => {
      const instruments = (
        (doc.instruments as Array<{ name?: string }>) ?? []
      ).map((i) => (typeof i === "string" ? i : i.name ?? ""));
      const genres = ((doc.genres as Array<{ name?: string }>) ?? []).map(
        (g) => (typeof g === "string" ? g : g.name ?? "")
      );
      const skills = ((doc.skills as Array<{ name?: string }>) ?? []).map(
        (s) => (typeof s === "string" ? s : s.name ?? "")
      );
      const region =
        typeof doc.region === "string"
          ? doc.region
          : (doc.region as { name?: string } | null)?.name ?? "";

      return {
        id: `db-${String(doc.id)}`,
        slug: (doc.slug as string) ?? "",
        name: doc.name as string,
        type: (doc.type as "individual" | "band") ?? "individual",
        gender: (doc.gender as Member["gender"]) ?? "man",
        city: (doc.city as string) ?? "",
        region,
        country: (doc.country as "NL" | "BE") ?? "NL",
        instruments,
        genres,
        experienceYears: (doc.experienceYears as number) ?? 0,
        isPro: (doc.isPro as boolean) ?? false,
        available: (doc.available as boolean) ?? false,
        tagline: (doc.tagline as string) ?? "",
        bio:
          typeof doc.bio === "string"
            ? doc.bio
            : doc.bio
              ? "Biografie beschikbaar."
              : "",
        skills,
        lookingFor: (doc.lookingFor as string) ?? "",
        influences: ((doc.influences as Array<{ value: string }>) ?? []).map(
          (i) => i.value
        ),
        videos:
          (doc.videos as Array<{ title: string; youtubeId: string }>) ?? [],
        socials: (doc.socials as Array<{ label: string; href: string }>) ?? [],
        joinedAt: (doc.createdAt as string) ?? new Date().toISOString(),
        lastActive: "recent",
        friendsCount: 0,
        accent: "bg-[#fe6f61]",
        avatar:
          typeof doc.avatar === "string"
            ? undefined
            : (doc.avatar as { url?: string | null } | null)?.url ?? undefined,
        cover:
          typeof doc.cover === "string"
            ? undefined
            : (doc.cover as { url?: string | null } | null)?.url ?? undefined,
      };
    });
  } catch {
    return [];
  }
}

export default async function LedenPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; instrument?: string }>;
}) {
  const params = await searchParams;

  const payloadProfiles = await getPayloadProfiles();

  // Merge: Payload profiles first, then dummy data (excluding duplicates by slug)
  const payloadSlugs = new Set(payloadProfiles.map((p) => p.slug));
  const dummyFiltered = MEMBERS.filter((m) => !payloadSlugs.has(m.slug));
  const allMembers = [...payloadProfiles, ...dummyFiltered];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Vind muzikanten
        </h1>
        <p className="mt-2 text-muted-foreground">
          Filter op instrument, genre, ervaring, locatie, type en geslacht om
          precies de muzikant of band te vinden die je zoekt.
        </p>
      </div>

      <MembersDirectory
        initialQuery={params.q ?? ""}
        initialInstrument={params.instrument ?? "all"}
        members={allMembers}
      />
    </div>
  );
}
