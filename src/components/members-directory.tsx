"use client";

import * as React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import {
  MEMBERS,
  INSTRUMENTS,
  GENRES,
  REGIONS,
  EXPERIENCE_OPTIONS,
  GENDER_OPTIONS,
  TYPE_OPTIONS,
  type Member,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MemberCard } from "@/components/member-card";

type Filters = {
  q: string;
  instrument: string;
  genre: string;
  experience: string;
  region: string;
  gender: string;
  type: string;
  onlyAvailable: boolean;
};

const ALL = "all";

const emptyFilters = (init?: Partial<Filters>): Filters => ({
  q: "",
  instrument: ALL,
  genre: ALL,
  experience: ALL,
  region: ALL,
  gender: ALL,
  type: ALL,
  onlyAvailable: false,
  ...init,
});

function toggleArrayValue(current: string, value: string) {
  return current === value ? ALL : value;
}

export function MembersDirectory({
  initialQuery = "",
  initialInstrument = ALL,
  members,
}: {
  initialQuery?: string;
  initialInstrument?: string;
  members?: Member[];
}) {
  const membersList = members ?? MEMBERS;
  const [filters, setFilters] = React.useState<Filters>(
    emptyFilters({
      q: initialQuery,
      instrument: INSTRUMENTS.includes(
        initialInstrument as (typeof INSTRUMENTS)[number]
      )
        ? initialInstrument
        : ALL,
    })
  );
  const [sort, setSort] = React.useState("newest");

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const results = React.useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    let list = membersList.filter((m) => {
      if (q) {
        const haystack = [
          m.name,
          m.city,
          m.region,
          ...m.instruments,
          ...m.genres,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.instrument !== ALL && !m.instruments.includes(filters.instrument))
        return false;
      if (filters.genre !== ALL && !m.genres.includes(filters.genre))
        return false;
      if (filters.region !== ALL && m.region !== filters.region) return false;
      if (filters.gender !== ALL && m.gender !== filters.gender) return false;
      if (filters.type !== ALL && m.type !== filters.type) return false;
      if (filters.onlyAvailable && !m.available) return false;
      if (filters.experience !== ALL) {
        const opt = EXPERIENCE_OPTIONS.find((o) => o.value === filters.experience);
        if (opt && (m.experienceYears < opt.min || m.experienceYears > opt.max))
          return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "experience") return b.experienceYears - a.experienceYears;
      if (sort === "popular") return b.friendsCount - a.friendsCount;
      if (sort === "name") return a.name.localeCompare(b.name);
      return b.joinedAt.localeCompare(a.joinedAt);
    });

    return list;
  }, [filters, sort, membersList]);

  const activeCount = [
    filters.instrument,
    filters.genre,
    filters.experience,
    filters.region,
    filters.gender,
    filters.type,
  ].filter((v) => v !== ALL).length + (filters.onlyAvailable ? 1 : 0);

  const filterPanel = (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Instrument</Label>
        <Select
          value={filters.instrument}
          onValueChange={(v) => set("instrument", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Alle instrumenten" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Alle instrumenten</SelectItem>
            {INSTRUMENTS.map((i) => (
              <SelectItem key={i} value={i}>
                {i}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Genre</Label>
        <Select value={filters.genre} onValueChange={(v) => set("genre", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Alle genres" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Alle genres</SelectItem>
            {GENRES.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Ervaring</Label>
        <Select
          value={filters.experience}
          onValueChange={(v) => set("experience", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Elke ervaring" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Elke ervaring</SelectItem>
            {EXPERIENCE_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Provincie / regio</Label>
        <Select value={filters.region} onValueChange={(v) => set("region", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Heel NL & BE" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Heel NL &amp; BE</SelectItem>
            {REGIONS.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Type</Label>
        <Select value={filters.type} onValueChange={(v) => set("type", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Iedereen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Iedereen</SelectItem>
            {TYPE_OPTIONS.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Geslacht</Label>
        <Select value={filters.gender} onValueChange={(v) => set("gender", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Maakt niet uit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Maakt niet uit</SelectItem>
            {GENDER_OPTIONS.map((g) => (
              <SelectItem key={g.value} value={g.value}>
                {g.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={filters.onlyAvailable}
          onChange={(e) => set("onlyAvailable", e.target.checked)}
          className="size-4 accent-[var(--primary)]"
        />
        Alleen beschikbare muzikanten
      </label>

      {activeCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => setFilters(emptyFilters({ q: filters.q }))}
        >
          <X className="size-4" /> Filters wissen
        </Button>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Desktop filters */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-xl border bg-card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-display text-base font-semibold">
            <SlidersHorizontal className="size-4" /> Filters
          </h2>
          {filterPanel}
        </div>
      </aside>

      <div>
        {/* Search + sort + mobile filter trigger */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filters.q}
              onChange={(e) => set("q", e.target.value)}
              placeholder="Zoek op naam, instrument of plaats…"
              className="pl-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal className="size-4" />
                  Filters
                  {activeCount > 0 && (
                    <Badge className="ml-1">{activeCount}</Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="px-4 pb-8">{filterPanel}</div>
              </SheetContent>
            </Sheet>

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Nieuwste leden</SelectItem>
                <SelectItem value="popular">Meest connecties</SelectItem>
                <SelectItem value="experience">Meeste ervaring</SelectItem>
                <SelectItem value="name">Naam (A-Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <p className="mb-4 text-sm text-muted-foreground">
          {results.length}{" "}
          {results.length === 1 ? "muzikant" : "muzikanten"} gevonden
        </p>

        {results.length > 0 ? (
          <div
            className={cn(
              "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            )}
          >
            {results.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed py-20 text-center">
            <p className="font-medium">Geen muzikanten gevonden</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Probeer je filters te verruimen of te wissen.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setFilters(emptyFilters())}
            >
              Filters wissen
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
