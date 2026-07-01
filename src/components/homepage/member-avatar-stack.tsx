"use client";

import { MEMBERS, initials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function MemberAvatarStack({
  count = 3200,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const members = MEMBERS.slice(0, 5);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex -space-x-2.5">
        {members.map((member) => (
          <Avatar
            key={member.id}
            className={cn(
              "size-9 border-2 sm:size-10 border-[var(--studio-avatar-ring)]"
            )}
          >
            <AvatarFallback
              className={cn(
                "text-[10px] font-semibold text-white sm:text-xs",
                member.accent
              )}
            >
              {initials(member.name)}
            </AvatarFallback>
          </Avatar>
        ))}
      </div>
      <p className="text-sm text-[var(--studio-muted)]">
        <span className="font-semibold text-[var(--studio-fg)] opacity-80">
          {new Intl.NumberFormat("nl-NL").format(count)}+
        </span>{" "}
        muzikanten al ingeschreven
      </p>
    </div>
  );
}
