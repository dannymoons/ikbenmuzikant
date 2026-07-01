import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  LISTINGS,
  LISTING_TYPE_META,
  type ListingType,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { ListingCard } from "@/components/listing-card";

const validTypes = Object.keys(LISTING_TYPE_META) as ListingType[];

export function generateStaticParams() {
  return validTypes.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const meta = LISTING_TYPE_META[type as ListingType];
  if (!meta) return { title: "Listings" };
  return { title: meta.title, description: meta.description };
}

export default async function ListingTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!validTypes.includes(type as ListingType)) notFound();

  const meta = LISTING_TYPE_META[type as ListingType];
  const items = LISTINGS.filter((l) => l.type === type);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/listings">
            <ArrowLeft className="size-4" /> Alle listings
          </Link>
        </Button>
      </div>
      <PageHeader title={meta.title} description={meta.description} />

      {items.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed py-20 text-center text-muted-foreground">
          Nog geen listings in deze categorie.
        </div>
      )}
    </div>
  );
}
