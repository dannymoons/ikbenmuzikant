import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  BadgeCheck,
  Music2,
  Pencil,
  CheckCircle2,
  AlertTriangle,
  Star,
  Target,
  Wrench,
} from "lucide-react";

import { getMyProfile } from "@/lib/profile-actions";
import { getCurrentUser } from "@/lib/auth-actions";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = { title: "Mijn profiel" };

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function ProfielPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const profile = await getMyProfile();
  if (!profile) redirect("/inloggen");

  const instrumentNames = (profile.instruments ?? []).map((i) =>
    typeof i === "string" ? i : i.name
  );
  const genreNames = (profile.genres ?? []).map((g) =>
    typeof g === "string" ? g : g.name
  );
  const skillNames = (profile.skills ?? []).map((s) =>
    typeof s === "string" ? s : s.name
  );
  const regionName =
    typeof profile.region === "string" ? profile.region : profile.region?.name;
  const influences = (profile.influences ?? []).map((i) => i.value);
  const bioText =
    typeof profile.bio === "string"
      ? profile.bio
      : profile.bio
        ? "Biografie beschikbaar."
        : "";

  const isIncomplete =
    !profile.city || instrumentNames.length === 0 || !profile.tagline;

  return (
    <div className="studio-home pb-16">
      {/* Cover banner */}
      <div
        className={cn(
          "relative h-44 sm:h-56",
          profile.available ? "bg-[#fe6f61]" : "bg-[#2781b3]"
        )}
      >
        {typeof profile.cover === "object" && profile.cover?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.cover.url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 to-black/40" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Avatar */}
        <div className="-mt-14 sm:-mt-16">
          <Avatar className="size-28 border-4 border-[var(--studio-bg)] shadow-xl sm:size-32">
            {typeof profile.avatar === "object" && profile.avatar?.url && (
              <AvatarImage src={profile.avatar.url} alt={profile.name} />
            )}
            <AvatarFallback className="bg-[#fe6f61] text-3xl font-bold text-white">
              {initials(profile.name)}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Profile info */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold sm:text-3xl">
                {profile.name}
              </h1>
              {profile.isPro && (
                <Badge className="gap-1 bg-primary/20 text-primary">
                  <BadgeCheck className="size-3.5" /> Pro
                </Badge>
              )}
            </div>
            {profile.city && (
              <p className="mt-1 flex items-center gap-1 text-sm text-[var(--studio-muted)]">
                <MapPin className="size-3.5" /> {profile.city}
                {regionName && `, ${regionName}`}
              </p>
            )}
            {profile.tagline && (
              <p className="mt-2 max-w-xl text-sm text-[var(--studio-subtle)]">
                {profile.tagline}
              </p>
            )}
            {profile.available && (
              <Badge
                variant="accent"
                className="mt-2 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                <CheckCircle2 className="size-3" />
                Beschikbaar
              </Badge>
            )}
          </div>

          <Button asChild>
            <Link href="/profiel/bewerken">
              <Pencil className="size-4" /> Profiel bewerken
            </Link>
          </Button>
        </div>

        {/* Incomplete profile warning */}
        {isIncomplete && (
          <Card className="mt-8 border-amber-500/30 bg-amber-500/5">
            <CardContent className="flex items-start gap-4 pt-6">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15">
                <AlertTriangle className="size-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Profiel nog niet compleet</p>
                <p className="mt-1 text-sm text-[var(--studio-muted)]">
                  Voeg je instrumenten, locatie en een korte beschrijving toe
                  zodat andere muzikanten je beter kunnen vinden.
                </p>
                <Button asChild size="sm" className="mt-3">
                  <Link href="/profiel/bewerken">Profiel aanvullen</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main content grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Left column */}
          <div className="space-y-6">
            {bioText && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="font-display">
                    Over {profile.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-[var(--studio-muted)]">
                    {bioText}
                  </p>
                </CardContent>
              </Card>
            )}

            {profile.lookingFor && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display text-base">
                    <Target className="size-4 text-primary" /> Op zoek naar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[var(--studio-muted)]">
                    {profile.lookingFor}
                  </p>
                </CardContent>
              </Card>
            )}

            {influences.length > 0 && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display text-base">
                    <Star className="size-4 text-primary" /> Invloeden
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {influences.map((i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-[var(--studio-glass)] text-[var(--studio-subtle)]"
                    >
                      {i}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            )}

            {skillNames.length > 0 && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display text-base">
                    <Wrench className="size-4 text-primary" /> Vaardigheden
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skillNames.map((s) => (
                    <Badge
                      key={s}
                      variant="outline"
                      className="border-[var(--studio-border-strong)] text-[var(--studio-subtle)]"
                    >
                      {s}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right column — sidebar */}
          <aside className="space-y-6">
            {instrumentNames.length > 0 && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display text-base">
                    <Music2 className="size-4 text-primary" /> Instrumenten
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {instrumentNames.map((i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-primary/10 text-primary"
                    >
                      {i}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            )}

            {genreNames.length > 0 && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="font-display text-base">
                    Genres
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {genreNames.map((g) => (
                    <Badge
                      key={g}
                      variant="outline"
                      className="border-[var(--studio-border-strong)] text-[var(--studio-subtle)]"
                    >
                      {g}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--studio-muted)]">Type</span>
                  <span className="font-medium">
                    {profile.type === "band"
                      ? "Band / groep"
                      : "Individuele muzikant"}
                  </span>
                </div>
                {profile.experienceYears != null && (
                  <>
                    <Separator className="bg-[var(--studio-border)]" />
                    <div className="flex justify-between">
                      <span className="text-[var(--studio-muted)]">
                        Ervaring
                      </span>
                      <span className="font-medium">
                        {profile.experienceYears} jaar
                      </span>
                    </div>
                  </>
                )}
                {regionName && (
                  <>
                    <Separator className="bg-[var(--studio-border)]" />
                    <div className="flex justify-between">
                      <span className="text-[var(--studio-muted)]">Regio</span>
                      <span className="font-medium">{regionName}</span>
                    </div>
                  </>
                )}
                <Separator className="bg-[var(--studio-border)]" />
                <div className="flex justify-between">
                  <span className="text-[var(--studio-muted)]">Land</span>
                  <span className="font-medium">
                    {profile.country === "BE" ? "België" : "Nederland"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Public profile link */}
        {profile.slug && (
          <p className="mt-8 text-center text-sm text-[var(--studio-muted)]">
            Je publieke profiel:{" "}
            <Link
              href={`/profile/${profile.slug}`}
              className="font-medium text-primary hover:underline"
            >
              ikbenmuzikant.nl/profile/{profile.slug}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
