import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export const metadata: Metadata = { title: "E-mail verificatie" };

export default async function VerificatiePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) redirect("/inloggen");

  let verified = false;
  try {
    const payload = await getPayload({ config });
    await payload.verifyEmail({
      collection: "users",
      token,
    });
    verified = true;
  } catch {
    verified = false;
  }

  return (
    <div className="studio-home flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-1/3 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full blur-[120px] ${
            verified ? "bg-emerald-500/10" : "bg-destructive/10"
          }`}
        />
      </div>

      <div className="relative w-full max-w-md text-center">
        <div className="mb-8">
          <Logo className="mx-auto" />
        </div>

        <div className="rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-8 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-center">
            <div
              className={`flex size-14 items-center justify-center rounded-full ${
                verified ? "bg-emerald-500/15" : "bg-destructive/15"
              }`}
            >
              {verified ? (
                <CheckCircle2 className="size-7 text-emerald-500" />
              ) : (
                <XCircle className="size-7 text-destructive" />
              )}
            </div>
          </div>

          {verified ? (
            <>
              <h1 className="font-display text-2xl font-bold">
                E-mail geverifieerd!
              </h1>
              <p className="mt-3 text-sm text-[var(--studio-muted)]">
                Je account is bevestigd. Je kunt nu je profiel verder aanvullen
                en andere muzikanten ontdekken.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button size="lg" asChild className="rounded-xl">
                  <Link href="/profile">
                    Ga naar je profiel <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-xl border-[var(--studio-border-strong)] bg-[var(--studio-surface)]"
                >
                  <Link href="/leden">Ontdek muzikanten</Link>
                </Button>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl font-bold">
                Verificatie mislukt
              </h1>
              <p className="mt-3 text-sm text-[var(--studio-muted)]">
                Deze verificatielink is ongeldig of verlopen. Log in om een
                nieuwe verificatie-e-mail te ontvangen.
              </p>
              <Button size="lg" asChild className="mt-8 w-full rounded-xl">
                <Link href="/inloggen">Naar inloggen</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
