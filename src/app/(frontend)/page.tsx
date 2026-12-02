import { getSiteStats, listProfiles } from "@/lib/profiles";
import { HomeInteractive } from "@/components/homepage/home-interactive";
import { StatsBar } from "@/components/homepage/stats-bar";
import { QuickMatch } from "@/components/homepage/quick-match";
import { HowItWorks } from "@/components/homepage/how-it-works";
import { PlatformStory } from "@/components/homepage/platform-story";

// Prerendered and refreshed in the background; profile and ad changes revalidate it too.
export const revalidate = 3600;

export default async function HomePage() {
  const [members, stats] = await Promise.all([listProfiles(24), getSiteStats()]);

  return (
    <div className="studio-home -mt-px">
      <HomeInteractive members={members} memberCount={stats.members} />
      <StatsBar stats={stats} />
      <QuickMatch />
      <HowItWorks />
      <PlatformStory members={members} memberCount={stats.members} />
    </div>
  );
}
