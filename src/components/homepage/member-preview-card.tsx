import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  Music2,
  Clock,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { type Member, initials, experienceLabel, placeLabel } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function MemberPreviewCard({ member }: { member: Member }) {
  return (
    <Link
      href={`/leden/${member.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-[var(--studio-surface-hover)] hover:shadow-[var(--studio-card-shadow)]"
    >
      <div
        className={cn(
          "pointer-events-none absolute -top-8 -right-8 size-28 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-50",
          member.accent
        )}
      />

      <div className="relative flex items-start gap-4">
        <Avatar className="size-14 shrink-0 border-2 border-[var(--studio-border-strong)]">
          {member.avatar && <AvatarImage src={member.avatar} alt="" />}
          <AvatarFallback className={cn("font-semibold text-white", member.accent)}>
            {initials(member.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-display font-semibold group-hover:text-primary">
              {member.name}
            </h3>
            {member.isPro && (
              <BadgeCheck className="size-4 shrink-0 text-primary" />
            )}
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-[var(--studio-muted)]">
            <MapPin className="size-3.5 shrink-0" />
            {placeLabel(member) || "Locatie onbekend"}
          </p>
        </div>
      </div>

      <p className="relative mt-4 line-clamp-2 text-sm text-[var(--studio-subtle)]">
        {member.tagline}
      </p>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {member.instruments.slice(0, 3).map((inst) => (
          <span
            key={inst}
            className="inline-flex items-center gap-1 rounded-md bg-[var(--studio-glass)] px-2 py-0.5 text-xs text-[var(--studio-subtle)]"
          >
            <Music2 className="size-3" />
            {inst}
          </span>
        ))}
      </div>

      <div className="relative mt-3 flex flex-wrap gap-1.5">
        {member.genres.slice(0, 2).map((genre) => (
          <span
            key={genre}
            className="rounded-full border border-[var(--studio-border-strong)] px-2 py-0.5 text-xs text-[var(--studio-faint)]"
          >
            {genre}
          </span>
        ))}
        {member.genres.length > 2 && (
          <span className="rounded-full border border-[var(--studio-border-strong)] px-2 py-0.5 text-xs text-[var(--studio-faint)]">
            +{member.genres.length - 2}
          </span>
        )}
      </div>

      {member.lookingFor && (
        <p className="relative mt-3 line-clamp-2 text-xs italic text-[var(--studio-faint)]">
          &ldquo;{member.lookingFor}&rdquo;
        </p>
      )}

      <div className="relative mt-auto flex items-center justify-between border-t border-[var(--studio-border)] pt-4 text-xs text-[var(--studio-faint)]">
        <span>{experienceLabel(member.experienceYears)}</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" />
            {member.lastActive}
          </span>
          {member.available && (
            <span className="inline-flex items-center gap-1 text-emerald-500 dark:text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              Beschikbaar
            </span>
          )}
        </div>
      </div>

      <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Bekijk profiel <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}
