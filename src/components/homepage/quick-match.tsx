"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

import { matchPrompts } from "@/lib/home-content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function QuickMatch() {
  const [step, setStep] = React.useState(0);
  const [selections, setSelections] = React.useState<string[]>([]);

  const handleSelection = (answer: string) => {
    const next = [...selections, answer];
    setSelections(next);
    if (step < matchPrompts.length - 1) {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setStep(0);
    setSelections([]);
  };

  return (
    <section className="border-t border-[var(--studio-border)] bg-[var(--studio-bg-alt)]">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Vind je match in 3 stappen
          </h2>
          <p className="mt-3 text-[var(--studio-muted)]">
            Beantwoord drie simpele vragen en ontdek wie bij jou past.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] p-6 backdrop-blur sm:p-8">
          {selections.length < matchPrompts.length ? (
            <>
              <div className="mb-5 flex gap-1">
                {matchPrompts.map((prompt, i) => (
                  <div
                    key={prompt.question}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      i <= step ? "bg-primary" : "bg-[var(--studio-wizard-inactive)]"
                    )}
                  />
                ))}
              </div>
              <p className="font-display text-xl font-bold sm:text-2xl">
                {matchPrompts[step].question}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {matchPrompts[step].answers.map((answer) => (
                  <button
                    key={answer}
                    type="button"
                    onClick={() => handleSelection(answer)}
                    className="rounded-full border border-[var(--studio-border-strong)] px-4 py-2 text-sm font-medium text-[var(--studio-pill-text)] transition-all active:scale-[0.98] hover:border-primary hover:bg-primary/15 hover:text-[var(--studio-fg)]"
                  >
                    {answer}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <Sparkles className="mx-auto size-7 text-primary" />
              <p className="mt-3 font-display text-xl font-bold">
                We vonden matches voor jou!
              </p>
              <p className="mt-2 text-sm text-[var(--studio-muted)]">
                Een {selections[0]} die {selections[1]} speelt in{" "}
                {selections[2]}
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Button asChild>
                  <Link href="/leden">Bekijk resultaten</Link>
                </Button>
                <Button
                  variant="outline"
                  onClick={reset}
                  className="border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)]"
                >
                  Opnieuw
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
