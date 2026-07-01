import { homeSteps } from "@/lib/home-content";
import { Card, CardContent } from "@/components/ui/card";

export function HowItWorks() {
  return (
    <section className="border-t border-[var(--studio-border)] bg-[var(--studio-bg-alt)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Hoe het werkt
          </h2>
          <p className="mt-2 text-[var(--studio-muted)]">
            In drie stappen van inschrijven naar samen spelen.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {homeSteps.map((step) => (
            <Card
              key={step.step}
              className="relative gap-0 border-[var(--studio-border)] bg-[var(--studio-surface)] pt-0 text-[var(--studio-fg)]"
            >
              <CardContent className="space-y-3 pt-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-[var(--studio-step-num)]">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--studio-muted)]">{step.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
