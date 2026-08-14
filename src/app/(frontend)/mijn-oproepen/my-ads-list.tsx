"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  Pencil,
  Power,
  PowerOff,
  Trash2,
  Loader2,
  MapPin,
  Clock,
} from "lucide-react";

import { setAdActive, deleteAd } from "@/lib/ad-actions";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type MyAd = {
  id: string;
  slug: string;
  title: string;
  type: "zoekt-muzikant" | "biedt-aan";
  city: string;
  active: boolean;
  createdAt: string;
  instruments: string[];
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "vandaag";
  if (days === 1) return "gisteren";
  if (days < 7) return `${days} dagen geleden`;
  if (days < 14) return "1 week geleden";
  return `${Math.floor(days / 7)} weken geleden`;
}

export function MyAdsList({ ads }: { ads: MyAd[] }) {
  return (
    <div className="space-y-4">
      {ads.map((ad) => (
        <MyAdCard key={ad.id} ad={ad} />
      ))}
    </div>
  );
}

function MyAdCard({ ad }: { ad: MyAd }) {
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();
  const [error, setError] = React.useState<string | null>(null);

  function handleToggle() {
    setError(null);
    startTransition(async () => {
      const res = await setAdActive(ad.id, !ad.active);
      if (!res.success) setError(res.error ?? "Er ging iets mis.");
      else router.refresh();
    });
  }

  function handleDelete() {
    if (!window.confirm(`Weet je zeker dat je "${ad.title}" wilt verwijderen?`)) {
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await deleteAd(ad.id);
      if (!res.success) setError(res.error ?? "Er ging iets mis.");
      else router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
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
            {!ad.active && (
              <Badge
                variant="outline"
                className="shrink-0 border-[var(--studio-border-strong)] text-[var(--studio-muted)]"
              >
                Inactief
              </Badge>
            )}
            <h2 className="truncate font-display font-semibold">{ad.title}</h2>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--studio-subtle)]">
            {ad.instruments.length > 0 && (
              <span className="truncate">{ad.instruments.join(", ")}</span>
            )}
            {ad.city && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" />
                {ad.city}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" />
              {timeAgo(ad.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-3 text-xs text-destructive">{error}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--studio-border)] pt-4">
        <Button
          asChild
          size="sm"
          variant="outline"
          className="border-[var(--studio-outline-btn)] bg-transparent"
        >
          <Link href={`/oproepen/${ad.slug}`}>
            <Eye className="size-4" /> Bekijken
          </Link>
        </Button>
        <Button
          asChild
          size="sm"
          variant="outline"
          className="border-[var(--studio-outline-btn)] bg-transparent"
        >
          <Link href={`/oproepen/${ad.slug}/bewerken`}>
            <Pencil className="size-4" /> Bewerken
          </Link>
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pending}
          onClick={handleToggle}
          className="border-[var(--studio-outline-btn)] bg-transparent"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : ad.active ? (
            <PowerOff className="size-4" />
          ) : (
            <Power className="size-4" />
          )}
          {ad.active ? "Deactiveren" : "Activeren"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pending}
          onClick={handleDelete}
          className="border-destructive/30 bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 className="size-4" /> Verwijderen
        </Button>
      </div>
    </div>
  );
}
