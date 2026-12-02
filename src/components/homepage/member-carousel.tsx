"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { Member } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MemberPreviewCard } from "@/components/homepage/member-preview-card";

export function MemberCarousel({
  members,
  className,
}: {
  members: Member[];
  className?: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    // Defer the first read so state is not set synchronously inside the effect.
    const frame = requestAnimationFrame(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(frame);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (members.length === 0) return null;

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {members.map((member) => (
            <div
              key={member.id}
              className="min-w-0 shrink-0 grow-0 basis-[calc(100%/1.2)] pl-4 sm:basis-[calc(100%/2.2)] lg:basis-[calc(100%/3)]"
            >
              <MemberPreviewCard member={member} />
            </div>
          ))}
        </div>
      </div>

      {members.length > 1 && (
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Vorige muzikanten"
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            className="size-9 border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)] disabled:opacity-30"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Volgende muzikanten"
            disabled={!canScrollNext}
            onClick={scrollNext}
            className="size-9 border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)] disabled:opacity-30"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
