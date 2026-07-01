import Link from "next/link";
import { Building2, GraduationCap, Store, ArrowRight, Plus } from "lucide-react";

import { LISTINGS, LISTING_TYPE_META, type ListingType } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { ListingCard } from "@/components/listing-card";

export const metadata = {
  title: "Listings",
  description:
    "Ontdek oefenruimtes, docenten en muziekwinkels in Nederland en België.",
};

const icons: Record<ListingType, typeof Building2> = {
  oefenruimtes: Building2,
  docenten: GraduationCap,
  winkels: Store,
};

const types: ListingType[] = ["oefenruimtes", "docenten", "winkels"];

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        title="Listings"
        description="Ontdek oefenruimtes, docenten en muziekwinkels in jouw regio."
      >
        <Button variant="outline">
          <Plus className="size-4" /> Plaats een listing
        </Button>
      </PageHeader>

      <div className="mb-12 grid gap-6 md:grid-cols-3">
        {types.map((type) => {
          const meta = LISTING_TYPE_META[type];
          const Icon = icons[type];
          const count = LISTINGS.filter((l) => l.type === type).length;
          return (
            <Link key={type} href={`/listings/${type}`} className="group">
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="space-y-3 pt-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent/40 text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <h2 className="flex items-center gap-1 font-display text-lg font-semibold group-hover:text-primary">
                    {meta.title}
                    <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </h2>
                  <p className="text-sm text-muted-foreground">{meta.description}</p>
                  <p className="text-xs text-muted-foreground">{count} listings</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <h2 className="mb-6 font-display text-2xl font-bold">Uitgelicht</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LISTINGS.slice(0, 6).map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
