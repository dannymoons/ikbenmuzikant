import { Mail, MessageSquare, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Contact",
  description: "Neem contact op met het team van ik ben muzikant.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        title="Contact"
        description="Een vraag, idee of samenwerking? We horen graag van je."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="pt-6">
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Naam</Label>
                  <Input id="name" placeholder="Je naam" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mailadres</Label>
                  <Input id="email" type="email" placeholder="jij@voorbeeld.nl" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Onderwerp</Label>
                <Input id="subject" placeholder="Waar gaat het over?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Bericht</Label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Je bericht…"
                  className="flex w-full rounded-md border bg-background px-3 py-2 text-sm shadow-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                />
              </div>
              <Button type="button" size="lg">
                Verstuur bericht
              </Button>
            </form>
          </CardContent>
        </Card>

        <aside className="space-y-4">
          <Card>
            <CardContent className="space-y-4 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent/40 text-accent-foreground">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="font-medium">E-mail</p>
                  <p className="text-muted-foreground">hallo@ikbenmuzikant.nl</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent/40 text-accent-foreground">
                  <MessageSquare className="size-4" />
                </span>
                <div>
                  <p className="font-medium">Community</p>
                  <p className="text-muted-foreground">
                    Vragen? Stel ze ook via de oproepen.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent/40 text-accent-foreground">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <p className="font-medium">Regio</p>
                  <p className="text-muted-foreground">Nederland &amp; België</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
