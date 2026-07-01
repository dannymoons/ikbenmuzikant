"use client";

import { cn } from "@/lib/utils";

const BAR_COUNT = 24;

export function SoundVisualizer({
  className,
  active = true,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <div
      className={cn("flex items-end justify-center gap-1", className)}
      aria-hidden
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "w-1 rounded-full bg-primary/80",
            active && "animate-sound-bar"
          )}
          style={{
            height: `${12 + (i % 5) * 8}px`,
            animationDelay: active ? `${i * 0.07}s` : undefined,
            animationDuration: active ? `${0.6 + (i % 4) * 0.15}s` : undefined,
          }}
        />
      ))}
    </div>
  );
}
