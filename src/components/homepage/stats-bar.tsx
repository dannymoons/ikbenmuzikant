"use client";

import { Megaphone, Mic2, Music, Users } from "lucide-react";

import { AnimatedStat } from "@/components/homepage/animated-stat";

export type SiteStats = { members: number; genres: number; cities: number; ads: number };

/** Live counts from the database. No marketing numbers. */
export function StatsBar({ stats }: { stats: SiteStats }) {
  const items = [
    { label: "Muzikanten", value: stats.members, icon: Users },
    { label: "Genres", value: stats.genres, icon: Music },
    { label: "Steden", value: stats.cities, icon: Mic2 },
    { label: "Actieve oproepen", value: stats.ads, icon: Megaphone },
  ];

  return (
    <section className="border-t border-[var(--studio-border)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-16 sm:px-6 md:grid-cols-4">
        {items.map((s) => (
          <AnimatedStat
            key={s.label}
            value={s.value}
            suffix=""
            label={s.label}
            icon={s.icon}
            className="text-[var(--studio-fg)] [&_.text-muted-foreground]:text-[var(--studio-muted)]"
          />
        ))}
      </div>
    </section>
  );
}
