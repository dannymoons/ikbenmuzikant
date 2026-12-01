"use client";

import * as React from "react";
import { UserPlus, UserCheck, MessageCircle, Loader2, Send, X } from "lucide-react";
import { useActionState } from "react";

import { toggleFollow } from "@/lib/social-actions";
import { sendMessage, type ActionResult } from "@/lib/social-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const messageInitial: ActionResult = { success: false };

export function ProfileActions({
  profileId,
  profileName,
}: {
  profileId: string;
  profileName: string;
}) {
  const [following, setFollowing] = React.useState(false);
  const [followPending, setFollowPending] = React.useState(false);
  const [showContact, setShowContact] = React.useState(false);
  const [msgState, msgAction, msgPending] = useActionState(
    sendMessage,
    messageInitial
  );

  async function handleFollow() {
    setFollowPending(true);
    const result = await toggleFollow(profileId);
    if (result.success) setFollowing((f) => !f);
    setFollowPending(false);
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleFollow}
          disabled={followPending}
          variant={following ? "outline" : "default"}
          className={
            following
              ? "border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)]"
              : ""
          }
        >
          {followPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : following ? (
            <UserCheck className="size-4" />
          ) : (
            <UserPlus className="size-4" />
          )}
          {following ? "Volgend" : "Volgen"}
        </Button>
        <Button
          variant="outline"
          className="border-[var(--studio-outline-btn)] bg-transparent text-[var(--studio-fg)] hover:bg-[var(--studio-surface-hover)]"
          onClick={() => setShowContact(true)}
        >
          <MessageCircle className="size-4" /> Bericht
        </Button>
      </div>

      {/* Contact form overlay */}
      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-bg)] p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                Bericht aan {profileName}
              </h2>
              <button
                onClick={() => setShowContact(false)}
                className="flex size-8 items-center justify-center rounded-full text-[var(--studio-muted)] transition-colors hover:bg-[var(--studio-surface-hover)] hover:text-[var(--studio-fg)]"
              >
                <X className="size-4" />
              </button>
            </div>

            {msgState.success ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-500/15">
                  <Send className="size-5 text-emerald-500" />
                </div>
                <p className="font-medium">Bericht verstuurd!</p>
                <p className="mt-1 text-sm text-[var(--studio-muted)]">
                  {profileName} ontvangt je bericht per e-mail.
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => setShowContact(false)}
                >
                  Sluiten
                </Button>
              </div>
            ) : (
              <form action={msgAction} className="space-y-4">
                <input type="hidden" name="recipientId" value={profileId} />

                {msgState.error && (
                  <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {msgState.error}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="subject">Onderwerp</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Bijv. Samenwerken?"
                    required
                    maxLength={200}
                    className="border-[var(--studio-border-strong)] bg-[var(--studio-surface)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="body">Bericht</Label>
                  <textarea
                    id="body"
                    name="body"
                    placeholder="Stel jezelf voor en vertel waar je naar op zoek bent..."
                    required
                    maxLength={2000}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-3 py-2 text-sm outline-none transition-colors placeholder:text-[var(--studio-input-placeholder)] focus:border-primary"
                  />
                  <p className="text-xs text-[var(--studio-muted)]">
                    Max 2000 tekens. {profileName} ontvangt dit als e-mail.
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowContact(false)}
                    className="border-[var(--studio-outline-btn)] bg-transparent"
                  >
                    Annuleren
                  </Button>
                  <Button type="submit" disabled={msgPending}>
                    {msgPending && <Loader2 className="size-4 animate-spin" />}
                    <Send className="size-4" />
                    Versturen
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
