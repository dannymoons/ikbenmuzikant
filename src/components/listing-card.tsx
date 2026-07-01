import Link from "next/link";
import { MapPin, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Listing } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link href={`/listings/${listing.type}/${listing.slug}`} className="group">
      <Card className="h-full gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md">
        <div className={cn("relative h-28", listing.accent)}>
          <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-medium shadow-sm">
            <Star className="size-3.5 fill-[#fcb900] text-[#fcb900]" />
            {listing.rating.toFixed(1)}
            <span className="text-muted-foreground">({listing.reviews})</span>
          </div>
        </div>
        <CardContent className="pt-4">
          <h3 className="font-display text-lg font-semibold group-hover:text-primary">
            {listing.name}
          </h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {listing.city}, {listing.region}
          </p>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {listing.summary}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {listing.tags.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
          {listing.price && (
            <p className="mt-3 text-sm font-medium text-primary">
              {listing.price}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
