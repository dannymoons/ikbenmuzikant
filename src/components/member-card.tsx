import Link from "next/link";
import { MapPin, Music2, BadgeCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { type Member, initials, experienceLabel } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function MemberCard({ member }: { member: Member }) {
  return (
    <Card className="group gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md">
      <Link href={`/profile/${member.slug}`} className="block">
        <div className={cn("relative h-24 overflow-hidden", member.accent)}>
          {member.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.cover}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
        <div className="-mt-10 flex flex-col px-6">
          <Avatar className="size-20 border-4 border-card shadow-sm">
            {member.avatar && (
              <AvatarImage src={member.avatar} alt={member.name} />
            )}
            <AvatarFallback
              className={cn("text-lg font-semibold text-white", member.accent)}
            >
              {initials(member.name)}
            </AvatarFallback>
          </Avatar>
          <div className="mt-3 flex items-center gap-1.5">
            <h3 className="truncate font-display text-base font-semibold group-hover:text-primary">
              {member.name}
            </h3>
            {member.isPro && (
              <BadgeCheck className="size-4 shrink-0 text-primary" />
            )}
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {member.city}
            <span className="text-muted-foreground/50">·</span>
            <span>{member.region}</span>
          </p>
        </div>
      </Link>

      <div className="mt-4 space-y-3 px-6 pb-6">
        <div className="flex flex-wrap gap-1.5">
          {member.instruments.slice(0, 3).map((i) => (
            <Badge key={i} variant="secondary" className="gap-1">
              <Music2 className="size-3" />
              {i}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {member.genres.slice(0, 3).map((g) => (
            <Badge key={g} variant="outline">
              {g}
            </Badge>
          ))}
          {member.genres.length > 3 && (
            <Badge variant="outline">+{member.genres.length - 3}</Badge>
          )}
        </div>
        <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
          <span>{experienceLabel(member.experienceYears)}</span>
          <span>
            {member.type === "band" ? "Band" : "Muzikant"}
            {member.available && (
              <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Beschikbaar
              </span>
            )}
          </span>
        </div>
      </div>
    </Card>
  );
}
