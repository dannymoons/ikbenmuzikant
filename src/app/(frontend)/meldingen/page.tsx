import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, UserPlus, Mail } from "lucide-react";

import { getCurrentUser } from "@/lib/auth-actions";

export const metadata: Metadata = { title: "Meldingen" };

type FeedItem = {
  id: string;
  kind: "follow" | "message";
  createdAt: string;
  actorName: string;
  actorSlug?: string;
  subject?: string;
};

function actorFrom(value: unknown): { name: string; slug?: string } {
  if (!value || typeof value !== "object") return { name: "Iemand" };
  const user = value as { name?: string; profile?: unknown };
  const profile =
    user.profile && typeof user.profile === "object"
      ? (user.profile as { slug?: string })
      : undefined;
  return { name: user.name ?? "Iemand", slug: profile?.slug };
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / (1000 * 60));
  if (mins < 1) return "zojuist";
  if (mins < 60) return `${mins} min geleden`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} uur geleden`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "gisteren";
  if (days < 7) return `${days} dagen geleden`;
  return `${Math.floor(days / 7)} weken geleden`;
}

export default async function MeldingenPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const profileId =
    typeof user.profile === "string"
      ? user.profile
      : (user.profile as { id?: string } | null)?.id;

  let items: FeedItem[] = [];

  if (profileId) {
    const { getPayload } = await import("payload");
    const config = (await import("@payload-config")).default;
    const payload = await getPayload({ config });

    const [follows, messages] = await Promise.all([
      payload.find({
        collection: "follows",
        where: { following: { equals: Number(profileId) } },
        depth: 2,
        limit: 50,
        sort: "-createdAt",
      }),
      payload.find({
        collection: "messages",
        where: { recipient: { equals: Number(profileId) } },
        depth: 2,
        limit: 50,
        sort: "-createdAt",
      }),
    ]);

    const followItems: FeedItem[] = follows.docs.map((doc) => {
      const actor = actorFrom(doc.follower);
      return {
        id: `follow-${doc.id}`,
        kind: "follow",
        createdAt: (doc.createdAt as string) ?? new Date().toISOString(),
        actorName: actor.name,
        actorSlug: actor.slug,
      };
    });

    const messageItems: FeedItem[] = messages.docs.map((doc) => {
      const actor = actorFrom(doc.sender);
      return {
        id: `message-${doc.id}`,
        kind: "message",
        createdAt: (doc.createdAt as string) ?? new Date().toISOString(),
        actorName: actor.name,
        actorSlug: actor.slug,
        subject: (doc.subject as string) ?? "",
      };
    });

    items = [...followItems, ...messageItems].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/15">
            <Bell className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Meldingen</h1>
            <p className="text-sm text-[var(--studio-muted)]">
              Nieuwe volgers en berichten.
            </p>
          </div>
        </div>

        <div className="mt-8">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--studio-border-strong)] py-16 text-center text-[var(--studio-muted)]">
              <Bell className="mx-auto mb-3 size-8 text-[var(--studio-faint)]" />
              <p>Je hebt nog geen meldingen.</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <NotificationRow item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationRow({ item }: { item: FeedItem }) {
  const isFollow = item.kind === "follow";
  const Icon = isFollow ? UserPlus : Mail;

  const body = (
    <div className="flex items-start gap-3 rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-3 transition-colors hover:border-primary/40 hover:bg-[var(--studio-surface-hover)]">
      <div
        className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ${
          isFollow
            ? "bg-primary/10 text-primary"
            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        }`}
      >
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm">
          <span className="font-medium">{item.actorName}</span>{" "}
          {isFollow ? (
            "volgt je nu."
          ) : (
            <>
              stuurde je een bericht
              {item.subject ? (
                <>
                  : <span className="text-[var(--studio-subtle)]">{item.subject}</span>
                </>
              ) : (
                "."
              )}
            </>
          )}
        </p>
        <p className="mt-0.5 text-xs text-[var(--studio-muted)]">
          {timeAgo(item.createdAt)}
        </p>
      </div>
    </div>
  );

  if (item.actorSlug) {
    return <Link href={`/profile/${item.actorSlug}`}>{body}</Link>;
  }
  return body;
}
