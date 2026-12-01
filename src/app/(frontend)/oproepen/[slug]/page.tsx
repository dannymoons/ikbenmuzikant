import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Music2, Clock, User, Guitar } from "lucide-react";

import { ADS, getAd, type Ad } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const accents = [
  "bg-[#fe6f61]",
  "bg-[#2781b3]",
  "bg-[#34c79a]",
  "bg-[#fcb900]",
  "bg-[#fe9f5b]",
  "bg-[#2bb6c0]",
];

async function getAdBySlug(slug: string): Promise<Ad | null> {
  try {
    const { getPayload } = await import("payload");
    const config = (await import("@payload-config")).default;
    const payload = await getPayload({ config });

    const result = await payload.find({
      collection: "ads",
      where: { slug: { equals: slug } },
      depth: 1,
      limit: 1,
    });

    const doc = result.docs[0];
    if (doc) {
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
        slug: (doc.slug as string) ?? slug,
        type: (doc.type as Ad["type"]) ?? "zoekt-muzikant",
        title: doc.title as string,
        instruments,
        genres,
        city: (doc.city as string) ?? "",
        region,
        description: (doc.description as string) ?? "",
        authorSlug: author?.slug ?? "",
        authorName: author?.name ?? "",
        accent: accents[String(doc.id).charCodeAt(String(doc.id).length - 1) % accents.length],
        createdAt: (doc.createdAt as string) ?? new Date().toISOString(),
      };
    }
  } catch {
    // fall through to mock
  }
  return getAd(slug) ?? null;
}

export function generateStaticParams() {
  return ADS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ad = await getAdBySlug(slug);
  if (!ad) return { title: "Oproep niet gevonden" };
  return {
    title: `${ad.title} — ${ad.city}`,
    description: ad.description.slice(0, 160),
  };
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

export default async function OproepDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ad = await getAdBySlug(slug);
  if (!ad) notFound();

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/oproepen"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--studio-muted)] hover:text-[var(--studio-fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Terug naar oproepen
        </Link>

        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className={cn(
              "text-xs",
              ad.type === "zoekt-muzikant"
                ? "bg-primary/10 text-primary"
                : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            )}
          >
            {ad.type === "zoekt-muzikant" ? "Zoekt muzikant" : "Biedt zich aan"}
          </Badge>
          <span className="text-xs text-[var(--studio-muted)]">
            <Clock className="mr-1 inline size-3" />
            {timeAgo(ad.createdAt)}
          </span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
          {ad.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3 text-sm text-[var(--studio-subtle)]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" />
            {ad.city}, {ad.region}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Music2 className="size-4" />
            {ad.instruments.join(", ")}
          </span>
        </div>

        {/* Description */}
        <Card className="mt-8 border-[var(--studio-border)] bg-[var(--studio-surface)]">
          <CardContent className="pt-6">
            <p className="whitespace-pre-line leading-relaxed text-[var(--studio-muted)]">
              {ad.description}
            </p>
          </CardContent>
        </Card>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {ad.instruments.map((i) => (
            <Badge key={i} variant="secondary" className="bg-primary/10 text-primary">
              <Guitar className="size-3" />
              {i}
            </Badge>
          ))}
          {ad.genres.map((g) => (
            <Badge
              key={g}
              variant="outline"
              className="border-[var(--studio-border-strong)] text-[var(--studio-subtle)]"
            >
              {g}
            </Badge>
          ))}
        </div>

        {/* Author + CTA */}
        <Card className="mt-8 border-[var(--studio-border)] bg-[var(--studio-surface)]">
          <CardContent className="flex items-center justify-between gap-4 pt-6">
            <div className="flex items-center gap-3">
              <div className={cn("flex size-10 items-center justify-center rounded-full text-white", ad.accent)}>
                <User className="size-5" />
              </div>
              <div>
                <Link
                  href={`/profile/${ad.authorSlug}`}
                  className="font-medium hover:text-primary"
                >
                  {ad.authorName}
                </Link>
                <p className="text-xs text-[var(--studio-muted)]">Geplaatst door</p>
              </div>
            </div>
            <Button asChild>
              <Link href={`/profile/${ad.authorSlug}`}>Bekijk profiel</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
