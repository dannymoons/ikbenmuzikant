import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <p className="font-display text-7xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">
        Deze pagina bestaat (nog) niet
      </h1>
      <p className="mt-2 text-muted-foreground">
        Misschien is de noot verkeerd gespeeld. Ga terug naar huis of bekijk de
        leden.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Naar home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/leden">Bekijk de leden</Link>
        </Button>
      </div>
    </div>
  );
}
