"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import type { Member } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MemberCarousel } from "@/components/homepage/member-carousel";

export function MembersPreview({
  members,
  activeInstrument,
}: {
  members: Member[];
  activeInstrument: string | null;
}) {
  return (
    <section className="border-t border-[var(--studio-border)] bg-[var(--studio-bg-alt)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="mb-3 bg-primary/20 text-primary hover:bg-primary/20">
              <Sparkles className="mr-1 size-3" />
              Live preview
            </Badge>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {activeInstrument
                ? `${activeInstrument}-spelers bij jou in de buurt`
                : "Ontdek onze nieuwste muzikanten"}
            </h2>
            <p className="mt-2 text-[var(--studio-muted)]">
              Klik op een instrument hierboven om direct te filteren.
            </p>
          </div>
          <Button
            variant="outline"
            asChild
            className="border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)]"
          >
            <Link href="/leden">
              Alle leden <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <MemberCarousel
          key={activeInstrument ?? "all"}
          members={members}
          className="mt-10"
        />

        {members.length === 0 && (
          <p className="mt-8 text-center text-[var(--studio-muted)]">
            Geen muzikanten gevonden voor dit instrument.{" "}
            <Link href="/leden" className="text-primary underline">
              Bekijk alle leden
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
