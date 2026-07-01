import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Star,
  Phone,
  Globe,
  Mail,
  Clock,
} from "lucide-react";

import { LISTINGS, getListing, LISTING_TYPE_META } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ type: l.type, slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return { title: "Listing niet gevonden" };
  return { title: listing.name, description: listing.summary };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { slug, type } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  const meta = LISTING_TYPE_META[listing.type];

  return (
    <div className="pb-16">
      <div className={cn("h-48 sm:h-64", listing.accent)} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-4 -mt-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/listings/${type}`}>
              <ArrowLeft className="size-4" /> {meta?.title ?? "Listings"}
            </Link>
          </Button>
        </div>

        <div className="-mt-16 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <Badge variant="secondary" className="mb-2">
                {meta?.singular}
              </Badge>
              <h1 className="font-display text-2xl font-bold sm:text-3xl">
                {listing.name}
              </h1>
              <p className="mt-1 flex items-center gap-1 text-muted-foreground">
                <MapPin className="size-4" /> {listing.city}, {listing.region}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg border px-3 py-2">
              <Star className="size-4 fill-[#fcb900] text-[#fcb900]" />
              <span className="font-semibold">{listing.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">
                ({listing.reviews} reviews)
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {listing.tags.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Over {listing.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  {listing.description}
                </p>
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-base">Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {listing.price && (
                  <p className="font-medium text-primary">{listing.price}</p>
                )}
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="size-4" /> +31 (0)6 12 34 56 78
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="size-4" /> info@voorbeeld.nl
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="size-4" /> www.voorbeeld.nl
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="size-4" /> Ma-za 10:00 - 18:00
                </p>
                <Button className="w-full">Neem contact op</Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
