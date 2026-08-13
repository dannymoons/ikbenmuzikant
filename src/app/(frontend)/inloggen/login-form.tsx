"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Disc3, Loader2 } from "lucide-react";

import { login, type AuthState } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";

const initialState: AuthState = { success: false };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const v = state.values;

  return (
    <div className="studio-home flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Logo className="mx-auto" />
        </div>

        <div className="rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-8 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/15">
              <Disc3 className="size-6 text-primary" />
            </div>
          </div>

          <h1 className="text-center font-display text-2xl font-bold">
            Welkom terug
          </h1>
          <p className="mt-1 text-center text-sm text-[var(--studio-muted)]">
            Log in om verder te gaan met je netwerk.
          </p>

          {state.error && (
            <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {state.error}
            </div>
          )}

          <form action={formAction} className="mt-8 space-y-5">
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
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-surface)]"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Wachtwoord</Label>
                <Link
                  href="/wachtwoord-vergeten"
                  className="text-xs text-primary hover:underline"
                >
                  Vergeten?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-surface)]"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-xl"
              disabled={pending}
            >
              {pending && <Loader2 className="size-4 animate-spin" />}
              Inloggen
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--studio-muted)]">
          Nog geen account?{" "}
          <Link
            href="/aanmelden"
            className="font-medium text-primary hover:underline"
          >
            Gratis inschrijven
          </Link>
        </p>
      </div>
    </div>
  );
}
