"use client";

import * as React from "react";

import type { Member } from "@/lib/data";
import { Hero } from "@/components/homepage/hero";
import { MembersPreview } from "@/components/homepage/members-preview";

/** The instrument filter shared by the hero pills and the member preview. */
export function HomeInteractive({
  members,
  memberCount,
}: {
  members: Member[];
  memberCount: number;
}) {
  const [activeInstrument, setActiveInstrument] = React.useState<string | null>(null);
  const preview = activeInstrument
    ? members.filter((m) => m.instruments.includes(activeInstrument))
    : members;

  return (
    <>
      <Hero
        activeInstrument={activeInstrument}
        onInstrumentChange={setActiveInstrument}
        members={members}
        memberCount={memberCount}
      />
      <MembersPreview members={preview} activeInstrument={activeInstrument} />
    </>
  );
}
