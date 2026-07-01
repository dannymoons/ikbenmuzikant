"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { getCurrentUser } from "./auth-actions";

export type ActionResult = {
  success: boolean;
  error?: string;
};

async function getPayloadInstance() {
  return getPayload({ config });
}

/**
 * Follow a profile. If already following, unfollow instead (toggle).
 */
export async function toggleFollow(profileId: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const payload = await getPayloadInstance();

  const existing = await payload.find({
    collection: "follows",
    where: {
      and: [
        { follower: { equals: user.id } },
        { following: { equals: profileId } },
      ],
    },
    limit: 1,
  });

  if (existing.docs.length > 0) {
    await payload.delete({
      collection: "follows",
      id: existing.docs[0].id,
    });
    return { success: true };
  }

  await payload.create({
    collection: "follows",
    data: {
      follower: user.id,
      following: profileId,
    },
  });

  return { success: true };
}

/**
 * Check if current user follows a profile.
 */
export async function isFollowing(profileId: string): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;

  const payload = await getPayloadInstance();

  const result = await payload.find({
    collection: "follows",
    where: {
      and: [
        { follower: { equals: user.id } },
        { following: { equals: profileId } },
      ],
    },
    limit: 1,
  });

  return result.docs.length > 0;
}

/**
 * Send a contact message to a profile. Stores in DB and sends via email.
 */
export async function sendMessage(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { success: false, error: "Je moet ingelogd zijn." };

  const recipientProfileId = formData.get("recipientId") as string;
  const subject = formData.get("subject") as string;
  const body = formData.get("body") as string;

  if (!subject?.trim()) {
    return { success: false, error: "Onderwerp is verplicht." };
  }
  if (!body?.trim()) {
    return { success: false, error: "Bericht is verplicht." };
  }
  if (body.length > 2000) {
    return { success: false, error: "Bericht mag maximaal 2000 tekens zijn." };
  }

  const payload = await getPayloadInstance();

  // Get recipient profile to find the owner's email
  const profile = await payload.findByID({
    collection: "profiles",
    id: recipientProfileId,
    depth: 1,
  });

  if (!profile) {
    return { success: false, error: "Profiel niet gevonden." };
  }

  // Store the message
  const message = await payload.create({
    collection: "messages",
    data: {
      sender: user.id,
      recipient: recipientProfileId,
      subject,
      body,
    },
  });

  // Send email notification to the recipient
  const owner = profile.owner as { email?: string; name?: string } | undefined;
  if (owner?.email) {
    try {
      await payload.sendEmail({
        to: owner.email,
        subject: `Nieuw bericht van ${user.name}: ${subject}`,
        text: [
          `Hoi ${owner.name ?? ""},`,
          "",
          `${user.name} heeft je een bericht gestuurd op ik ben muzikant:`,
          "",
          `Onderwerp: ${subject}`,
          "",
          body,
          "",
          "---",
          "Je kunt reageren door rechtstreeks op deze e-mail te antwoorden of door in te loggen op ikbenmuzikant.nl.",
        ].join("\n"),
      });

      await payload.update({
        collection: "messages",
        id: message.id,
        data: { emailSent: true },
      });
    } catch {
      // Email failed but message is stored — don't fail the entire action
    }
  }

  return { success: true };
}
