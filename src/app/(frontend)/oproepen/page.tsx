import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Search, MapPin, Music2, Clock } from "lucide-react";

import { ADS, type Ad } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Oproepen — Muzikanten gezocht & aangeboden",
  description:
    "Vind muzikanten voor je band of bied jezelf aan. Bekijk oproepen per instrument, genre en regio.",
};

const accents = [
  "bg-[#fe6f61]",
  "bg-[#2781b3]",
  "bg-[#34c79a]",
  "bg-[#fcb900]",
  "bg-[#fe9f5b]",
  "bg-[#2bb6c0]",
];

async function getPayloadAds(): Promise<Ad[]> {
  try {
    const { getPayload } = await import("payload");
    const config = (await import("@payload-config")).default;
    const payload = await getPayload({ config });

    const result = await payload.find({
      collection: "ads",
      where: { active: { equals: true } },
      limit: 200,
      depth: 1,
      sort: "-createdAt",
    });

    return result.docs.map((doc, i) => {
      const instruments = (
        (doc.instruments as Array<{ name?: string }>) ?? []
      ).map((x) => (typeof x === "string" ? x : x.name ?? ""));
      const genres = (
        (doc.genres as Array<{ name?: string }>) ?? []
      ).map((x) => (typeof x === "string" ? x : x.name ?? ""));
      const region =
        typeof doc.region === "string"
          ? doc.region
          : (doc.region as { name?: string } | null)?.name ?? "";
      const author =
        typeof doc.author === "string"
          ? null
          : (doc.author as { slug?: string; name?: string } | null);

      return {
        id: `db-${String(doc.id)}`,
        slug: (doc.slug as string) ?? "",
        type: (doc.type as Ad["type"]) ?? "zoekt-muzikant",
        title: doc.title as string,
        instruments,
        genres,
        city: (doc.city as string) ?? "",
        region,
        description: (doc.description as string) ?? "",
        authorSlug: author?.slug ?? "",
        authorName: author?.name ?? "",
        accent: accents[i % accents.length],
        createdAt: (doc.createdAt as string) ?? new Date().toISOString(),
      };
    });
  } catch {
    return [];
  }
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "vandaag";
  if (days === 1) return "gisteren";
  if (days < 7) return `${days} dagen geleden`;
  if (days < 14) return "1 week geleden";
  return `${Math.floor(days / 7)} weken geleden`;
}

export default async function OepropenPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; instrument?: string; region?: string }>;
}) {
  const filters = await searchParams;

  const payloadAds = await getPayloadAds();
  const payloadSlugs = new Set(payloadAds.map((a) => a.slug));
  const mockFiltered = ADS.filter((a) => !payloadSlugs.has(a.slug));
  let ads = [...payloadAds, ...mockFiltered].filter((a) => a.createdAt);

  if (filters.type) {
    ads = ads.filter((a) => a.type === filters.type);
  }
  if (filters.instrument) {
    ads = ads.filter((a) =>
      a.instruments.some((i) => i === filters.instrument)
    );
  }
  if (filters.region) {
    ads = ads.filter((a) => a.region === filters.region);
  }

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Oproepen</h1>
            <p className="mt-1 text-[var(--studio-muted)]">
              Muzikanten gezocht &amp; aangeboden
            </p>
          </div>
          <Button asChild>
            <Link href="/oproepen/nieuw">
              <Plus className="size-4" /> Plaats oproep
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          <FilterPill
            href="/oproepen"
            active={!filters.type}
            label="Alles"
          />
          <FilterPill
            href="/oproepen?type=zoekt-muzikant"
            active={filters.type === "zoekt-muzikant"}
            label="Zoekt muzikant"
          />
          <FilterPill
            href="/oproepen?type=biedt-aan"
            active={filters.type === "biedt-aan"}
            label="Biedt zich aan"
          />
        </div>

        {/* Results */}
        <div className="mt-8 space-y-4">
          {ads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--studio-border-strong)] py-16 text-center text-[var(--studio-muted)]">
              <Search className="mx-auto mb-3 size-8 text-[var(--studio-faint)]" />
              <p>Geen oproepen gevonden met deze filters.</p>
            </div>
          ) : (
            ads.map((ad) => <AdCard key={ad.id} ad={ad} />)
          )}
        </div>
      </div>
    </div>
  );
}

function AdCard({ ad }: { ad: Ad }) {
  return (
    <Link
      href={`/oproepen/${ad.slug}`}
      className="group block rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5 transition-all hover:border-primary/40 hover:bg-[var(--studio-surface-hover)] hover:shadow-[var(--studio-card-shadow)]"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className={cn(
                "shrink-0 text-xs",
                ad.type === "zoekt-muzikant"
                  ? "bg-primary/10 text-primary"
                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              )}
            >
              {ad.type === "zoekt-muzikant" ? "Gezocht" : "Aangeboden"}
            </Badge>
            <h2 className="truncate font-display font-semibold group-hover:text-primary">
              {ad.title}
            </h2>
          </div>

          <p className="mt-2 line-clamp-2 text-sm text-[var(--studio-muted)]">
            {ad.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--studio-subtle)]">
            <span className="inline-flex items-center gap-1">
              <Music2 className="size-3" />
              {ad.instruments.join(", ")}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {ad.city}, {ad.region}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" />
              {timeAgo(ad.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 gap-1.5 sm:mt-0">
          {ad.genres.slice(0, 3).map((g) => (
            <Badge
              key={g}
              variant="outline"
              className="border-[var(--studio-border-strong)] text-[var(--studio-subtle)]"
            >
              {g}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}

function FilterPill({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-[var(--studio-glass)] text-[var(--studio-pill-text)] hover:text-[var(--studio-pill-active-text)]"
      )}
    >
      {label}
    </Link>
  );
}
