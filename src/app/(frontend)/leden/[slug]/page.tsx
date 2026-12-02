import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  MapPin,
  BadgeCheck,
  Music2,
  Target,
  Wrench,
  Star,
  ExternalLink,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { initials, experienceLabel, placeLabel } from "@/lib/data";
import { getProfileBySlug } from "@/lib/profiles";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ViewerActions } from "./viewer-actions";

// Prerendered on first visit, then served from cache. Profile edits revalidate
// the page (see the Profiles collection hooks); the hour is a safety net.
export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = await getProfileBySlug(slug);
  if (!member) return { title: "Profiel niet gevonden" };
  return {
    title: member.instruments.length ? `${member.name} — ${member.instruments.join(", ")}` : member.name,
    description: member.tagline,
    // Empty profiles stay reachable by link but out of search engines.
    robots: member.listed ? undefined : { index: false },
  };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getProfileBySlug(slug);
  if (!member) notFound();


  const jsonLd = {
    "@context": "https://schema.org",
    "@type": member.type === "band" ? "MusicGroup" : "Person",
    name: member.name,
    description: member.tagline,
    url: `${siteConfig.url}/leden/${member.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: member.city,
      addressRegion: member.region,
      addressCountry: member.country,
    },
    knowsAbout: [...member.instruments, ...member.genres],
  };

  return (
    <div className="studio-home pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cover banner */}
      <div className={cn("relative h-44 sm:h-56", member.accent)}>
        {member.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.cover}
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
        {/* Avatar overlapping the banner */}
        <div className="-mt-14 sm:-mt-16">
          <Avatar className="size-28 border-4 border-[var(--studio-bg)] shadow-xl sm:size-32">
            {member.avatar && (
              <AvatarImage src={member.avatar} alt={member.name} />
            )}
            <AvatarFallback
              className={cn("text-3xl font-bold text-white", member.accent)}
            >
              {initials(member.name)}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Profile info — below the banner */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold sm:text-3xl">
                {member.name}
              </h1>
              {member.isPro && (
                <Badge className="gap-1 bg-primary/20 text-primary">
                  <BadgeCheck className="size-3.5" /> Pro
                </Badge>
              )}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--studio-muted)]">
              {placeLabel(member) && (
                <>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5" /> {placeLabel(member)}
                  </span>
                  <span className="text-[var(--studio-faint)]">·</span>
                </>
              )}
              <span>{member.type === "band" ? "Band / groep" : "Muzikant"}</span>
              {member.available && (
                <Badge variant="accent" className="ml-1 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-3" />
                  Beschikbaar
                </Badge>
              )}
            </p>
            <p className="mt-2 max-w-xl text-sm text-[var(--studio-subtle)]">
              {member.tagline}
            </p>
          </div>

          <ViewerActions ownerId={member.ownerId} profileId={member.id} profileName={member.name} />
        </div>

        {/* Body */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            <Tabs defaultValue="overzicht">
              <TabsList>
                <TabsTrigger value="overzicht">Overzicht</TabsTrigger>
                <TabsTrigger value="media">
                  Media{member.videos.length ? ` (${member.videos.length})` : ""}
                </TabsTrigger>
                <TabsTrigger value="vaardigheden">Vaardigheden</TabsTrigger>
              </TabsList>

              <TabsContent value="overzicht" className="space-y-6 pt-4">
                <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                  <CardHeader>
                    <CardTitle className="font-display">
                      Over {member.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-line leading-relaxed text-[var(--studio-muted)]">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>

                {member.lookingFor && (
                  <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-display text-base">
                        <Target className="size-4 text-primary" /> Op zoek naar
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[var(--studio-muted)]">{member.lookingFor}</p>
                    </CardContent>
                  </Card>
                )}

                {member.influences.length > 0 && (
                  <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-display text-base">
                        <Star className="size-4 text-primary" /> Invloeden
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {member.influences.map((i) => (
                        <Badge key={i} variant="secondary" className="bg-[var(--studio-glass)] text-[var(--studio-subtle)]">
                          {i}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="media" className="pt-4">
                {member.videos.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {member.videos.map((v) => (
                      <Card key={v.youtubeId} className="gap-0 overflow-hidden border-[var(--studio-border)] bg-[var(--studio-surface)] pt-0">
                        <div className="aspect-video w-full bg-black/20">
                          <iframe
                            className="size-full"
                            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                            title={v.title}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                        <CardContent className="py-4">
                          <p className="font-medium">{v.title}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-[var(--studio-border-strong)] py-16 text-center text-[var(--studio-muted)]">
                    Nog geen video&apos;s toegevoegd.
                  </div>
                )}
              </TabsContent>

              <TabsContent value="vaardigheden" className="pt-4">
                <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-display text-base">
                      <Wrench className="size-4 text-primary" /> Vaardigheden
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {member.skills.map((s) => (
                      <Badge key={s} variant="outline" className="border-[var(--studio-border-strong)] px-3 py-1 text-[var(--studio-subtle)]">
                        {s}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-base">
                  <Music2 className="size-4 text-primary" /> Instrumenten
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {member.instruments.map((i) => (
                  <Badge key={i} variant="secondary" className="bg-primary/10 text-primary">
                    {i}
                  </Badge>
                ))}
              </CardContent>
            </Card>

            <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <CardHeader>
                <CardTitle className="font-display text-base">Genres</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {member.genres.map((g) => (
                  <Badge key={g} variant="outline" className="border-[var(--studio-border-strong)] text-[var(--studio-subtle)]">
                    {g}
                  </Badge>
                ))}
              </CardContent>
            </Card>

            <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <CardHeader>
                <CardTitle className="font-display text-base">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <Detail label="Type">
                  {member.type === "band" ? "Band / groep" : "Individuele muzikant"}
                </Detail>
                <Separator className="bg-[var(--studio-border)]" />
                {member.experienceYears != null && (
                  <>
                    <Detail label="Ervaring">
                      {experienceLabel(member.experienceYears)} · {member.experienceYears} jaar
                    </Detail>
                    <Separator className="bg-[var(--studio-border)]" />
                  </>
                )}
                <Detail label="Regio">{member.region}</Detail>
                <Separator className="bg-[var(--studio-border)]" />
                <Detail label="Land">
                  {member.country === "NL" ? "Nederland" : "België"}
                </Detail>
                <Separator className="bg-[var(--studio-border)]" />
                <Detail label="Laatst actief">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" />
                    {member.lastActive}
                  </span>
                </Detail>
              </CardContent>
            </Card>

            {member.socials.length > 0 && (
              <Card className="border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <CardHeader>
                  <CardTitle className="font-display text-base">
                    Social media
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {member.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="flex items-center justify-between rounded-lg border border-[var(--studio-border)] px-3 py-2.5 text-sm transition-colors hover:border-primary/40 hover:bg-[var(--studio-surface-hover)]"
                    >
                      {s.label}
                      <ExternalLink className="size-3.5 text-[var(--studio-muted)]" />
                    </a>
                  ))}
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[var(--studio-muted)]">{label}</span>
      <span className="text-right font-medium">{children}</span>
    </div>
  );
}
