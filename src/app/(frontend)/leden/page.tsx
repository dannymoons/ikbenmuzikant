import type { Metadata } from "next";

import { listProfiles } from "@/lib/profiles";
import { MembersDirectory } from "@/components/members-directory";

export const metadata: Metadata = {
  title: "Alle leden — vind muzikanten in jouw regio",
  description:
    "Zoek en filter muzikanten op instrument, genre, ervaring, locatie en meer. Vind je muzikale match in Nederland en België.",
};

export default async function LedenPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; instrument?: string }>;
}) {
  const params = await searchParams;

  const members = await listProfiles();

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
        members={members}
      />
    </div>
  );
}
