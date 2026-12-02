import Link from "next/link";
import { ArrowRight, Heart, Users, Music2 } from "lucide-react";

import { initials, type Member } from "@/lib/data";
import { platformStory } from "@/lib/home-content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SoundVisualizer } from "@/components/homepage/sound-visualizer";

export function PlatformStory({
  members,
  memberCount,
}: {
  members: Member[];
  memberCount: number;
}) {
  const featured = members.slice(0, 4);
  const highlights = [
    {
      icon: Users,
      text: `${new Intl.NumberFormat("nl-NL").format(memberCount)} muzikanten in NL & BE`,
    },
    { icon: Music2, text: "Gratis inschrijven, binnen 2 minuten live" },
    { icon: Heart, text: "Gemaakt door muzikanten, voor muzikanten" },
  ];

  return (
    <section className="border-t border-[var(--studio-border)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Badge className="mb-4 bg-primary/20 text-primary hover:bg-primary/20">
            <Heart className="mr-1 size-3" />
            {platformStory.badge}
          </Badge>
          <h2 className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {platformStory.title}
          </h2>
          <div className="mt-6 space-y-4 text-[var(--studio-muted)]">
            {platformStory.paragraphs.map((p) => (
              <p key={p.id} className="leading-relaxed">
                {p.text}
              </p>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li
                key={item.text}
                className="flex items-center gap-3 text-sm text-[var(--studio-subtle)]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <item.icon className="size-4" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8 rounded-xl">
            <Link href={platformStory.cta.href}>
              {platformStory.cta.label} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-[var(--studio-border)] bg-linear-to-br from-[var(--studio-surface)] via-[var(--studio-bg-alt)] to-[var(--studio-bg)] p-8 sm:p-10">
          <div className="pointer-events-none absolute -top-12 -right-12 size-48 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 size-40 rounded-full bg-accent/15 blur-3xl" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, var(--studio-dot) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative flex flex-col items-center gap-8 py-6">
            <SoundVisualizer className="h-20 w-full max-w-xs" />
            <div className="grid w-full grid-cols-2 gap-3">
              {featured.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl border border-[var(--studio-border)] bg-[var(--studio-glass)] p-3 text-left"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                        member.accent
                      )}
                    >
                      {initials(member.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">
                        {member.name}
                      </p>
                      <p className="truncate text-[10px] text-[var(--studio-faint)]">
                        {member.city}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[10px] text-[var(--studio-muted)]">
                    {member.tagline}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[var(--studio-faint)]">
              Eén platform. Alle instrumenten. Jouw regio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
