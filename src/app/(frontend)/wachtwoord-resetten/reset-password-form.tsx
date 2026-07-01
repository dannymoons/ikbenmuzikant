"use client";

import { useActionState } from "react";
import Link from "next/link";
import { KeyRound, Loader2 } from "lucide-react";

import { resetPassword, type AuthState } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";

const initialState: AuthState = { success: false };

export function ResetPasswordForm({ token }: { token?: string }) {
  const [state, formAction, pending] = useActionState(
    resetPassword,
    initialState
  );

  if (!token) {
    return (
      <div className="studio-home flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12 sm:px-6">
        <div className="relative w-full max-w-md text-center">
          <Logo className="mx-auto mb-8" />
          <div className="rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-8">
            <h1 className="font-display text-2xl font-bold">Ongeldige link</h1>
            <p className="mt-3 text-sm text-[var(--studio-muted)]">
              Deze resetlink is ongeldig of verlopen. Vraag een nieuwe aan.
            </p>
            <Button asChild size="lg" className="mt-6 w-full rounded-xl">
              <Link href="/wachtwoord-vergeten">Nieuwe link aanvragen</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-home flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Logo className="mx-auto" />
        </div>

        <div className="rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-8 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/15">
              <KeyRound className="size-6 text-primary" />
            </div>
          </div>

          <h1 className="text-center font-display text-2xl font-bold">
            Nieuw wachtwoord
          </h1>
          <p className="mt-2 text-center text-sm text-[var(--studio-muted)]">
            Kies een nieuw wachtwoord voor je account.
          </p>

          {state.error && (
            <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {state.error}
            </div>
          )}

          <form action={formAction} className="mt-8 space-y-5">
            <input type="hidden" name="token" value={token} />
            <div className="space-y-2">
              <Label htmlFor="password">Nieuw wachtwoord</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                minLength={8}
                className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-surface)]"
              />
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
              Wachtwoord opslaan
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--studio-muted)]">
          <Link
            href="/inloggen"
            className="font-medium text-primary hover:underline"
          >
            Terug naar inloggen
          </Link>
        </p>
      </div>
    </div>
  );
}
