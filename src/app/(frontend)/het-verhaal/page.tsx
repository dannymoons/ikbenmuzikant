import Link from "next/link";
import { Users, Music, Mic2, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Het verhaal",
  description:
    "Waarom we ik ben muzikant hebben gebouwd: muzikanten met elkaar verbinden.",
};

const stats = [
  { icon: Users, value: "3.200+", label: "Muzikanten" },
  { icon: Music, value: "17", label: "Genres" },
  { icon: Mic2, value: "240+", label: "Steden" },
  { icon: Heart, value: "100%", label: "Gratis te starten" },
];

export default function HetVerhaalPage() {
  return (
    <div>
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            Samen muziek maken begint met elkaar vinden
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            ik ben muzikant ontstond uit een simpele frustratie: goede
            muzikanten vinden in je eigen regio is verrassend lastig. Dat wilden
            we oplossen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-base leading-relaxed text-foreground/90 sm:px-6">
        <p>
          Of je nu een drummer zoekt voor je band, een zangeres voor een
          studiosessie of gewoon mensen om mee te jammen — de juiste match maakt
          het verschil. Toch zijn muzikanten vaak verspreid over losse
          Facebook-groepen, prikborden en vage tips van vrienden.
        </p>
        <p>
          Daarom bouwden we één plek waar muzikanten in Nederland en België een
          compleet profiel maken, elkaar vinden op instrument, genre, ervaring
          en locatie, en direct contact leggen. Geen ruis, gewoon muziek.
        </p>
        <p>
          We geloven dat de mooiste samenwerkingen ontstaan als drempels laag
          zijn. Daarom is inschrijven gratis en duurt het maar twee minuten.
        </p>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px px-4 sm:px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 py-10 text-center"
            >
              <s.icon className="size-5 text-primary" />
              <span className="font-display text-2xl font-bold sm:text-3xl">
                {s.value}
              </span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Doe je mee?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Word onderdeel van de community en vind vandaag nog je muzikale match.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/aanmelden">Schrijf je gratis in</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/leden">Bekijk de leden</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
