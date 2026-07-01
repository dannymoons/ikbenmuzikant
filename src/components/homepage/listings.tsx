import Link from "next/link";
import { ArrowRight, Disc3 } from "lucide-react";

import { listingTypes, listingsSection } from "@/lib/home-content";
import { Button } from "@/components/ui/button";

export function Listings() {
  return (
    <section className="border-t border-[var(--studio-border)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {listingsSection.title}
          </h2>
          <p className="mt-2 text-[var(--studio-muted)]">
            {listingsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {listingTypes.map((l) => (
            <Link
              key={l.title}
              href={l.href}
              className="group flex flex-col rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-6 transition-all hover:border-[var(--studio-border-strong)] hover:bg-[var(--studio-surface-hover)]"
            >
              <l.icon className="size-6 text-accent" />
              <h3 className="mt-4 font-display text-lg font-semibold group-hover:text-primary">
                {l.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-[var(--studio-muted)]">
                {l.body}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Ontdek <ArrowRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-primary/30 bg-linear-to-br from-[var(--studio-cta-from)] via-[var(--studio-cta-via)] to-[var(--studio-cta-to)] p-10 text-center">
          <Disc3 className="pointer-events-none absolute -top-6 -right-6 size-32 text-primary/10" />
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Klaar om te jammen?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[var(--studio-muted)]">
            Meld je snel aan! Gratis en binnen 2 minuten
            geregeld.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="rounded-lg px-8">
              <Link href="/aanmelden">Gratis inschrijven</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-lg border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)]"
            >
              <Link href="/leden">Bekijk leden</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
