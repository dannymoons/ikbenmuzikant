import { NextResponse } from "next/server";
import { sendTestEmail } from "@/lib/resend";
import {
  sendWelcomeEmail,
  sendVerifyEmail,
  sendPasswordResetEmail,
  sendContactMessageEmail,
  sendNewFollowerEmail,
} from "@/lib/resend";

const TEST_EMAIL = "danny@moonsio.nl";

/**
 * GET /api/test-email
 * Sends a test email (welcome template) to danny@moonsio.nl
 *
 * GET /api/test-email?template=all
 * Sends all templates to danny@moonsio.nl
 *
 * GET /api/test-email?template=welcome|verify|reset|message|follower
 * Sends a specific template
 */
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Test endpoint disabled in production" },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const template = searchParams.get("template") ?? "welcome";
  const results: Record<string, { success: boolean; error?: string }> = {};

  const templates = template === "all"
    ? ["welcome", "verify", "reset", "message", "follower"]
    : [template];

  for (const t of templates) {
    switch (t) {
      case "welcome":
        results.welcome = await sendWelcomeEmail(TEST_EMAIL, "Danny Test");
        break;
      case "verify":
        results.verify = await sendVerifyEmail(
          TEST_EMAIL,
          "Danny Test",
          "fake-verification-token-123"
        );
        break;
      case "reset":
        results.reset = await sendPasswordResetEmail(
          TEST_EMAIL,
          "Danny Test",
          "fake-reset-token-456"
        );
        break;
      case "message":
        results.message = await sendContactMessageEmail(
          TEST_EMAIL,
          "Sander de Drummer",
          "Zullen we samen jammen?",
          "Hey Danny! Ik zag dat je ook in Rotterdam zit en rock speelt. Zullen we een keer een sessie plannen? Ik heb een oefenruimte beschikbaar op donderdag.",
          "sander-de-drummer"
        );
        break;
      case "follower":
        results.follower = await sendNewFollowerEmail(
          TEST_EMAIL,
          "Lisa Gitaar",
          "lisa-gitaar"
        );
        break;
      default:
        results[t] = { success: false, error: `Unknown template: ${t}` };
    }
  }

  const allSucceeded = Object.values(results).every((r) => r.success);

  return NextResponse.json(
    { ok: allSucceeded, results, sentTo: TEST_EMAIL },
    { status: allSucceeded ? 200 : 500 }
  );
}
