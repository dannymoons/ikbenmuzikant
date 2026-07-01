"use client";

import * as React from "react";

import { MEMBERS, type Member } from "@/lib/data";
import { Hero } from "@/components/homepage/hero";
import { MembersPreview } from "@/components/homepage/members-preview";
import { StatsBar } from "@/components/homepage/stats-bar";
import { QuickMatch } from "@/components/homepage/quick-match";
import { HowItWorks } from "@/components/homepage/how-it-works";
import { PlatformStory } from "@/components/homepage/platform-story";

function filterByInstrument(members: Member[], instrument: string | null) {
  if (!instrument) return members;
  return members.filter((m) => m.instruments.some((i) => i === instrument));
}

export default function HomePage() {
  const [activeInstrument, setActiveInstrument] = React.useState<string | null>(
    null
  );
  const preview = filterByInstrument(MEMBERS, activeInstrument);

  return (
    <div className="studio-home -mt-px">
      <Hero
        activeInstrument={activeInstrument}
        onInstrumentChange={setActiveInstrument}
      />
      <MembersPreview members={preview} activeInstrument={activeInstrument} />
      <StatsBar />
      <QuickMatch />
      <HowItWorks />
      <PlatformStory />
    </div>
  );
}
