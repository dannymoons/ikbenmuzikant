"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

export type AuthState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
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

  const fieldErrors: Record<string, string> = {};
  if (!name?.trim()) fieldErrors.name = "Naam is verplicht.";
  if (!email?.trim()) fieldErrors.email = "E-mailadres is verplicht.";
  if (!password || password.length < 8)
    fieldErrors.password = "Wachtwoord moet minimaal 8 tekens zijn.";
  if (!type) fieldErrors.type = "Kies een type.";

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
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

    // Create a linked profile
    const profile = await payload.create({
      collection: "profiles",
      data: {
        name,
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

    // Log the user in to get a token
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
        maxAge: 60 * 60 * 24 * 7, // 7 days (matches tokenExpiration)
      });
    }
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Er ging iets mis bij het aanmelden.";

    if (message.toLowerCase().includes("unique") || message.toLowerCase().includes("duplicate")) {
      return {
        success: false,
        fieldErrors: { email: "Dit e-mailadres is al in gebruik." },
      };
    }
    return { success: false, error: message };
  }

  redirect("/profile");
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

  if (!email?.trim() || !password) {
    return { success: false, error: "Vul je e-mailadres en wachtwoord in." };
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
    };
  }

  redirect("/profile");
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

  redirect("/profile");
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
