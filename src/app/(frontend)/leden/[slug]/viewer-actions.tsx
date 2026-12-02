"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";

import { useViewer } from "@/components/use-viewer";
import { Button } from "@/components/ui/button";
import { ProfileActions } from "./profile-actions";

/** Edit button for the owner, the message button for everyone else. */
export function ViewerActions({
  ownerId,
  profileId,
  profileName,
}: {
  ownerId: string;
  profileId: string;
  profileName: string;
}) {
  const viewer = useViewer();
  if (viewer === undefined) return <div className="h-10" aria-hidden />;

  if (viewer?.id === ownerId) {
    return (
      <Button asChild>
        <Link href="/profiel/bewerken">
          <Pencil className="size-4" /> Bewerk profiel
        </Link>
      </Button>
    );
  }
  return <ProfileActions profileId={profileId} profileName={profileName} signedIn={Boolean(viewer)} />;
}
