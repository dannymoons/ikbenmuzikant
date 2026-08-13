"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Music2, Users, Sparkles, MessageCircle, Loader2, Mail, CheckCircle2 } from "lucide-react";

import { register, type AuthState } from "@/lib/auth-actions";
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
import { Logo } from "@/components/logo";
import { TYPE_OPTIONS } from "@/lib/data";

const perks = [
  { icon: Users, text: "Vind muzikanten op instrument, genre en locatie" },
  { icon: Music2, text: "Maak een compleet muzikantenprofiel" },
  { icon: MessageCircle, text: "Stuur berichten en leg connecties" },
  { icon: Sparkles, text: "Plaats oproepen en vind je match" },
];

const initialState: AuthState = { success: false };

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, initialState);
  const v = state.values;

  return (
    <div className="studio-home grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Left panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[var(--studio-bg-alt)] p-12 lg:flex">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 size-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute right-0 bottom-0 size-72 rounded-full bg-accent/15 blur-[80px]" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, var(--studio-dot) 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <Logo className="relative" />
        <div className="relative space-y-8">
          <h2 className="font-display text-3xl font-bold leading-tight">
            Join de leukste muzikanten
            <br />
            <span className="text-primary">community</span> van NL &amp; BE
          </h2>
          <ul className="space-y-4">
            {perks.map((p) => (
              <li
                key={p.text}
                className="flex items-center gap-3 text-[var(--studio-subtle)]"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <p.icon className="size-4" />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
          <p className="text-sm text-[var(--studio-muted)]">
            Inschrijven is binnen 2 minuten gedaan en helemaal gratis.
          </p>
        </div>
        <p className="relative text-xs text-[var(--studio-faint)]">
          © {new Date().getFullYear()} ik ben muzikant
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {state.success && state.error === "verify-email" ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-emerald-500/15">
                <Mail className="size-6 text-emerald-500" />
              </div>
              <h1 className="font-display text-2xl font-bold">
                Check je inbox
              </h1>
              <p className="mt-3 text-sm text-[var(--studio-muted)]">
                We hebben een verificatie-e-mail gestuurd. Klik op de link in de
                e-mail om je account te activeren.
              </p>
              <p className="mt-6 text-xs text-[var(--studio-faint)]">
                Geen e-mail ontvangen? Check je spam-map of probeer opnieuw in
                te loggen.
              </p>
              <Link
                href="/inloggen"
                className="mt-4 inline-block font-medium text-primary hover:underline"
              >
                Naar inloggen
              </Link>
            </div>
          ) : (
          <>
          <h1 className="font-display text-2xl font-bold">
            Schrijf je gratis in
          </h1>
          <p className="mt-1 text-sm text-[var(--studio-muted)]">
            Maak je profiel aan en vind je muzikale match.
          </p>

          {state.error && state.error !== "verify-email" && (
            <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {state.error}
            </div>
          )}

          <form action={formAction} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Naam of bandnaam</Label>
              <Input
                id="name"
                name="name"
                defaultValue={v?.name ?? ""}
                key={`name-${!!v}`}
                placeholder="Bijv. Jan Jansen"
                required
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
              />
              {state.fieldErrors?.name && (
                <p className="text-xs text-destructive">{state.fieldErrors.name}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Ik ben een…</Label>
              <Select name="type" defaultValue={v?.type ?? ""} key={`type-${!!v}`} required>
                <SelectTrigger
                  id="type"
                  className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
                >
                  <SelectValue placeholder="Kies type" />
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {state.fieldErrors?.type && (
                <p className="text-xs text-destructive">{state.fieldErrors.type}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mailadres</Label>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue={v?.email ?? ""}
                key={`email-${!!v}`}
                placeholder="jij@voorbeeld.nl"
                required
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
              />
              {state.fieldErrors?.email && (
                <p className="text-xs text-destructive">
                  {state.fieldErrors.email}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Wachtwoord</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                minLength={8}
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
              />
              {state.fieldErrors?.password && (
                <p className="text-xs text-destructive">
                  {state.fieldErrors.password}
                </p>
              )}
              <p className="text-xs text-[var(--studio-muted)]">
                Minimaal 8 tekens
              </p>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-xl"
              disabled={pending}
            >
              {pending && <Loader2 className="size-4 animate-spin" />}
              Account aanmaken
            </Button>
            <p className="text-center text-xs text-[var(--studio-muted)]">
              Door je in te schrijven ga je akkoord met onze{" "}
              <Link
                href="/voorwaarden"
                className="underline hover:text-[var(--studio-fg)]"
              >
                voorwaarden
              </Link>
              .
            </p>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--studio-muted)]">
            Al een account?{" "}
            <Link
              href="/inloggen"
              className="font-medium text-primary hover:underline"
            >
              Inloggen
            </Link>
          </p>
          </>
          )}
        </div>
      </div>
    </div>
  );
}
