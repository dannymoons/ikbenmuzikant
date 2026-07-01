import { homeStats } from "@/lib/home-content";
import { AnimatedStat } from "@/components/homepage/animated-stat";

export function StatsBar() {
  return (
    <section className="border-t border-[var(--studio-border)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-16 sm:px-6 md:grid-cols-4">
        {homeStats.map((s) => (
          <AnimatedStat
            key={s.label}
            value={s.value}
            suffix={s.suffix}
            label={s.label}
            icon={s.icon}
            className="text-[var(--studio-fg)] [&_.text-muted-foreground]:text-[var(--studio-muted)]"
          />
        ))}
      </div>
    </section>
  );
}
