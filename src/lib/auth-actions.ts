"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { sendWelcomeEmail } from "./resend";
import { slugify } from "@/collections/taxonomies";

export type AuthState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

const COOKIE_PREFIX = "payload";
const COLLECTION_SLUG = "users";

async function getPayloadInstance() {
  return getPayload({ config });
}

/**
 * Create a new user account and set the auth cookie.
 */
export async function register(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const type = formData.get("type") as string;

  const values = { name: name ?? "", email: email ?? "", type: type ?? "" };

  const fieldErrors: Record<string, string> = {};
  if (!name?.trim()) fieldErrors.name = "Naam is verplicht.";
  if (!email?.trim()) fieldErrors.email = "E-mailadres is verplicht.";
  if (!password || password.length < 8)
    fieldErrors.password = "Wachtwoord moet minimaal 8 tekens zijn.";
  if (!type) fieldErrors.type = "Kies een type.";

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors, values };
  }

  const payload = await getPayloadInstance();

  try {
    // Create the user (Payload hashes the password automatically)
    const user = await payload.create({
      collection: COLLECTION_SLUG,
      data: {
        name,
        email,
        password,
        role: "member",
      },
    });

    // Generate a unique slug
    let slug = slugify(name);
    const existingSlug = await payload.find({
      collection: "profiles",
      where: { slug: { equals: slug } },
      limit: 1,
    });
    if (existingSlug.docs.length > 0) {
      slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    }

    // Create a linked profile
    const profile = await payload.create({
      collection: "profiles",
      data: {
        name,
        slug,
        type: type as "individual" | "band",
        owner: user.id,
        available: true,
      },
    });

    // Link profile back to user
    await payload.update({
      collection: COLLECTION_SLUG,
      id: user.id,
      data: { profile: profile.id },
    });

    // Try to log the user in immediately
    try {
      const loginResult = await payload.login({
        collection: COLLECTION_SLUG,
        data: { email, password },
      });

      if (loginResult.token) {
        const cookieStore = await cookies();
        cookieStore.set(`${COOKIE_PREFIX}-token`, loginResult.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          path: "/",
          sameSite: "lax",
          maxAge: 60 * 60 * 24 * 7,
        });
      }
    } catch {
      // Email verification is enabled — user can't log in yet.
      // Send welcome email and redirect to a confirmation notice.
      sendWelcomeEmail(email, name).catch(() => {});
      return {
        success: true,
        error: "verify-email",
      };
    }

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email, name).catch(() => {});
  } catch (err: unknown) {
    console.error("[register] error:", err);
    const message =
      err instanceof Error ? err.message : "";

    if (
      message.toLowerCase().includes("unique") ||
      message.toLowerCase().includes("duplicate") ||
      (message.toLowerCase().includes("invalid") && message.toLowerCase().includes("email"))
    ) {
      return {
        success: false,
        fieldErrors: { email: "Dit e-mailadres is al in gebruik." },
        values,
      };
    }
    return {
      success: false,
      error: "Er ging iets mis bij het aanmelden. Probeer het opnieuw.",
      values,
    };
  }

  redirect("/profiel/bewerken");
}

/**
 * Authenticate an existing user and set the auth cookie.
 */
export async function login(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const values = { email: email ?? "" };

  if (!email?.trim() || !password) {
    return { success: false, error: "Vul je e-mailadres en wachtwoord in.", values };
  }

  const payload = await getPayloadInstance();

  try {
    const result = await payload.login({
      collection: COLLECTION_SLUG,
      data: { email, password },
    });

    if (result.token) {
      const cookieStore = await cookies();
      cookieStore.set(`${COOKIE_PREFIX}-token`, result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
  } catch {
    return {
      success: false,
      error: "Onjuist e-mailadres of wachtwoord.",
      values,
    };
  }

  redirect("/profiel");
}

/**
 * Send a password reset email.
 */
export async function forgotPassword(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = formData.get("email") as string;

  if (!email?.trim()) {
    return { success: false, error: "Vul je e-mailadres in." };
  }

  const payload = await getPayloadInstance();

  try {
    await payload.forgotPassword({
      collection: COLLECTION_SLUG,
      data: { email },
    });
  } catch {
    // Don't reveal whether the email exists
  }

  return {
    success: true,
  };
}

/**
 * Reset password with a token.
 */
export async function resetPassword(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const token = formData.get("token") as string;
  const password = formData.get("password") as string;

  if (!token) {
    return { success: false, error: "Ongeldige of verlopen link." };
  }
  if (!password || password.length < 8) {
    return { success: false, error: "Wachtwoord moet minimaal 8 tekens zijn." };
  }

  const payload = await getPayloadInstance();

  try {
    const result = await payload.resetPassword({
      collection: COLLECTION_SLUG,
      data: { token, password },
      overrideAccess: true,
    });

    if (result.token) {
      const cookieStore = await cookies();
      cookieStore.set(`${COOKIE_PREFIX}-token`, result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
  } catch {
    return {
      success: false,
      error: "De resetlink is ongeldig of verlopen. Vraag een nieuwe aan.",
    };
  }

  redirect("/profiel");
}

/**
 * Log out the current user by clearing the auth cookie.
 */
export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(`${COOKIE_PREFIX}-token`);
  redirect("/inloggen");
}

/**
 * Get the currently authenticated user (for server components).
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(`${COOKIE_PREFIX}-token`)?.value;

  if (!token) return null;

  const payload = await getPayloadInstance();

  try {
    const { user } = await payload.auth({
      headers: new Headers({
        Authorization: `JWT ${token}`,
      }),
    });
    return user;
  } catch {
    return null;
  }
}
