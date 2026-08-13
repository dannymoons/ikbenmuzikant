"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Megaphone } from "lucide-react";

import { createAd, type AdFormState } from "@/lib/ad-actions";
import { INSTRUMENTS, GENRES, REGIONS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TaxonomyOption = { id: string; name: string };

type Taxonomies = {
  instruments: TaxonomyOption[];
  genres: TaxonomyOption[];
  regions: TaxonomyOption[];
};

const initialState: AdFormState = { success: false };

export function NewAdForm({ taxonomies }: { taxonomies: Taxonomies }) {
  const [state, formAction, pending] = useActionState(createAd, initialState);

  const instruments = taxonomies.instruments.length > 0
    ? taxonomies.instruments
    : INSTRUMENTS.map((i) => ({ id: i, name: i }));
  const genres = taxonomies.genres.length > 0
    ? taxonomies.genres
    : GENRES.map((g) => ({ id: g, name: g }));
  const regions = taxonomies.regions.length > 0
    ? taxonomies.regions
    : REGIONS.map((r) => ({ id: r, name: r }));

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Link
          href="/oproepen"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--studio-muted)] hover:text-[var(--studio-fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Terug naar oproepen
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/15">
            <Megaphone className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Nieuwe oproep</h1>
            <p className="text-sm text-[var(--studio-muted)]">
              Zoek je een muzikant of bied je jezelf aan?
            </p>
          </div>
        </div>

        {state.error && (
          <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {state.error}
          </div>
        )}

        <form action={formAction} className="mt-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="type">Type oproep</Label>
            <Select name="type" required>
              <SelectTrigger
                id="type"
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
              >
                <SelectValue placeholder="Kies type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zoekt-muzikant">Zoekt muzikant</SelectItem>
                <SelectItem value="biedt-aan">Biedt zich aan</SelectItem>
              </SelectContent>
            </Select>
            {state.fieldErrors?.type && (
              <p className="text-xs text-destructive">{state.fieldErrors.type}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Titel</Label>
            <Input
              id="title"
              name="title"
              placeholder="Bijv. Drummer gezocht voor punkband"
              required
              maxLength={120}
              className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            />
            {state.fieldErrors?.title && (
              <p className="text-xs text-destructive">{state.fieldErrors.title}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="instrument">Instrument(en)</Label>
              <Select name="instrument" required>
                <SelectTrigger
                  id="instrument"
                  className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
                >
                  <SelectValue placeholder="Kies instrument" />
                </SelectTrigger>
                <SelectContent>
                  {instruments.map((i) => (
                    <SelectItem key={i.id} value={i.id}>
                      {i.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {state.fieldErrors?.instrument && (
                <p className="text-xs text-destructive">{state.fieldErrors.instrument}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="genre">Genre</Label>
              <Select name="genre">
                <SelectTrigger
                  id="genre"
                  className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
                >
                  <SelectValue placeholder="Kies genre (optioneel)" />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g.id} value={g.id}>
                      {g.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="city">Plaats</Label>
              <Input
                id="city"
                name="city"
                placeholder="Bijv. Rotterdam"
                required
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Regio</Label>
              <Select name="region" required>
                <SelectTrigger
                  id="region"
                  className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
                >
                  <SelectValue placeholder="Kies regio" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {state.fieldErrors?.region && (
                <p className="text-xs text-destructive">{state.fieldErrors.region}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Omschrijving</Label>
            <textarea
              id="description"
              name="description"
              required
              maxLength={2000}
              rows={6}
              placeholder="Vertel iets over jezelf of je band, wat je zoekt en wat je te bieden hebt..."
              className="w-full resize-none rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--studio-input-placeholder)] focus:border-primary"
            />
            {state.fieldErrors?.description && (
              <p className="text-xs text-destructive">
                {state.fieldErrors.description}
              </p>
            )}
            <p className="text-xs text-[var(--studio-muted)]">
              Max 2000 tekens. Wees specifiek over wat je zoekt.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              asChild
              className="border-[var(--studio-outline-btn)] bg-transparent"
            >
              <Link href="/oproepen">Annuleren</Link>
            </Button>
            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="size-4 animate-spin" />}
              Oproep plaatsen
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
