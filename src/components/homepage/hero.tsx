"use client";

import * as React from "react";
import { Search, Disc3 } from "lucide-react";

import { popularInstruments } from "@/lib/home-content";
import { cn } from "@/lib/utils";
import type { Member } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MemberAvatarStack } from "@/components/homepage/member-avatar-stack";

export function Hero({
  activeInstrument,
  onInstrumentChange,
  members,
  memberCount,
}: {
  activeInstrument: string | null;
  onInstrumentChange: (instrument: string | null) => void;
  members: Member[];
  memberCount: number;
}) {
  const [query, setQuery] = React.useState("");

  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-[80px]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--studio-dot) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] px-4 py-1.5 text-sm backdrop-blur">
          <Disc3 className="size-4 animate-spin text-primary animation-duration-[8s]" />
          <span className="text-[var(--studio-muted)]">
            Start jouw band vandaag nog
          </span>
        </div>

        <h1 className="font-display max-w-4xl text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          De leukste manier om{" "}
          <span className="bg-linear-to-r from-primary to-[#ff9a8b] bg-clip-text text-transparent">
            muzikanten
          </span>{" "}
          te vinden
        </h1>

        <p className="mt-6 mb-8 max-w-2xl text-lg text-[var(--studio-muted)] text-pretty">
          Vind muzikanten in de buurt, filter op instrument en genre, en start
          vandaag nog een samenwerking. Gratis, snel en gemaakt door muzikanten.
        </p>

        <form
          action="/leden"
          className="w-full max-w-2xl rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-2 backdrop-blur-md"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 px-4">
              <Search className="size-5 shrink-0 text-primary" />
              <input
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Zoek op naam, instrument of stad…"
                className="h-12 w-full bg-transparent text-base outline-none placeholder:text-[var(--studio-input-placeholder)]"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-12 rounded-xl px-8 sm:shrink-0"
            >
              Zoek muzikant
            </Button>
          </div>
        </form>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {popularInstruments.slice(0, 6).map((inst) => (
            <button
              key={inst.name}
              type="button"
              onClick={() =>
                onInstrumentChange(
                  activeInstrument === inst.name ? null : inst.name
                )
              }
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all",
                activeInstrument === inst.name
                  ? "border-primary bg-primary/20 text-[var(--studio-pill-active-text)] shadow-[0_0_20px_rgba(254,111,97,0.3)]"
                  : "border-[var(--studio-border-strong)] bg-[var(--studio-glass)] text-[var(--studio-pill-text)] hover:text-[var(--studio-fg)]"
              )}
            >
              <span>{inst.emoji}</span>
              {inst.name}
            </button>
          ))}
        </div>

        <MemberAvatarStack className="mt-10" members={members} count={memberCount} />
      </div>
    </section>
  );
}
