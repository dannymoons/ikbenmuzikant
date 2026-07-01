"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Loader2, CheckCircle2 } from "lucide-react";

import { forgotPassword, type AuthState } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";

const initialState: AuthState = { success: false };

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    forgotPassword,
    initialState
  );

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
              {state.success ? (
                <CheckCircle2 className="size-6 text-emerald-500" />
              ) : (
                <Mail className="size-6 text-primary" />
              )}
            </div>
          </div>

          {state.success ? (
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold">Check je inbox</h1>
              <p className="mt-3 text-sm text-[var(--studio-muted)]">
                Als er een account met dit e-mailadres bestaat, ontvang je binnen
                enkele minuten een link om je wachtwoord te resetten.
              </p>
            </div>
          ) : (
            <>
              <h1 className="text-center font-display text-2xl font-bold">
                Wachtwoord vergeten
              </h1>
              <p className="mt-2 text-center text-sm text-[var(--studio-muted)]">
                Vul je e-mailadres in en we sturen een link om je wachtwoord te
                resetten.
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
                    placeholder="jij@voorbeeld.nl"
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
                  Resetlink versturen
                </Button>
              </form>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-[var(--studio-muted)]">
          <Link
            href="/inloggen"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-3.5" />
            Terug naar inloggen
          </Link>
        </p>
      </div>
    </div>
  );
}
