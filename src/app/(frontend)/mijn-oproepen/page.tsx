import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, Megaphone } from "lucide-react";

import { getCurrentUser } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { MyAdsList, type MyAd } from "./my-ads-list";

export const metadata: Metadata = { title: "Mijn oproepen" };

function toName(value: unknown): string {
  if (value && typeof value === "object")
    return String((value as { name?: unknown }).name ?? "");
  return "";
}

export default async function MijnOproepenPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const profileId =
    typeof user.profile === "string"
      ? user.profile
      : (user.profile as { id?: string } | null)?.id;

  let ads: MyAd[] = [];

  if (profileId) {
    const { getPayload } = await import("payload");
    const config = (await import("@payload-config")).default;
    const payload = await getPayload({ config });

    const result = await payload.find({
      collection: "ads",
      where: { author: { equals: Number(profileId) } },
      depth: 1,
      limit: 200,
      sort: "-createdAt",
    });

    ads = result.docs.map((doc) => ({
      id: String(doc.id),
      slug: (doc.slug as string) ?? "",
      title: (doc.title as string) ?? "",
      type: (doc.type as MyAd["type"]) ?? "zoekt-muzikant",
      city: (doc.city as string) ?? "",
      active: Boolean(doc.active),
      createdAt: (doc.createdAt as string) ?? new Date().toISOString(),
      instruments: ((doc.instruments as unknown[]) ?? []).map(toName).filter(Boolean),
    }));
  }

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/15">
              <Megaphone className="size-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Mijn oproepen</h1>
              <p className="text-sm text-[var(--studio-muted)]">
                Beheer je geplaatste oproepen.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/oproepen/nieuw">
              <Plus className="size-4" /> Nieuwe oproep
            </Link>
          </Button>
        </div>

        <div className="mt-8">
          {ads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--studio-border-strong)] py-16 text-center text-[var(--studio-muted)]">
              <Megaphone className="mx-auto mb-3 size-8 text-[var(--studio-faint)]" />
              <p>Je hebt nog geen oproepen geplaatst.</p>
              <Button asChild className="mt-4">
                <Link href="/oproepen/nieuw">
                  <Plus className="size-4" /> Plaats je eerste oproep
                </Link>
              </Button>
            </div>
          ) : (
            <MyAdsList ads={ads} />
          )}
        </div>
      </div>
    </div>
  );
}
