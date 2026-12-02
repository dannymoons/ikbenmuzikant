"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { getCurrentUser } from "./auth-actions";
import { sendContactMessageEmail, sendNewFollowerEmail } from "./resend";

export type ActionResult = {
  success: boolean;
  error?: string;
};

const MESSAGES_PER_HOUR = 10;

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

  try {
    await payload.create({
      collection: "follows",
      data: {
        follower: user.id,
        following: profileId,
      },
    });
  } catch {
    // A double click raced past the check above; the unique index kept one follow.
    return { success: true };
  }

  // Notify the profile owner about the new follower (non-blocking)
  try {
    const profile = await payload.findByID({
      collection: "profiles",
      id: profileId,
      depth: 1,
    });
    const owner = profile?.owner as { email?: string } | undefined;
    const followerProfile = user.profile as { slug?: string } | undefined;
    if (owner?.email && followerProfile?.slug) {
      sendNewFollowerEmail(
        owner.email,
        user.name ?? "Iemand",
        followerProfile.slug
      ).catch(() => {});
    }
  } catch {
    // Non-critical, don't fail the action
  }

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

  // Every message sends an email from our domain: cap it to protect deliverability.
  const recent = await payload.count({
    collection: "messages",
    where: {
      and: [
        { sender: { equals: user.id } },
        { createdAt: { greater_than: new Date(Date.now() - 60 * 60 * 1000).toISOString() } },
      ],
    },
  });
  if (recent.totalDocs >= MESSAGES_PER_HOUR) {
    return { success: false, error: "Je hebt het maximum aantal berichten per uur bereikt. Probeer het later opnieuw." };
  }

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
      const senderProfile = user.profile as { slug?: string } | undefined;
      await sendContactMessageEmail(
        owner.email,
        user.name ?? "Iemand",
        subject,
        body,
        senderProfile?.slug
      );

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
