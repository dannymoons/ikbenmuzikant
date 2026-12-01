// Server-only helpers. Deliberately not "use server": these must never be
// callable as Server Actions from the browser.
import type { ReactElement } from "react";
import { Resend } from "resend";
import { ContactMessage } from "@/components/email/contact-message";
import { Welcome } from "@/components/email/welcome";
import { NewFollower } from "@/components/email/new-follower";
import { PasswordReset } from "@/components/email/password-reset";
import { VerifyEmail } from "@/components/email/verify-email";

const FROM = `${process.env.RESEND_FROM_NAME ?? "Ik Ben Muzikant"} <${process.env.RESEND_FROM_ADDRESS ?? "noreply@ikbenmuzikant.nl"}>`;

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000";

type EmailResult = { success: boolean; error?: string };

let client: Resend | null = null;

/**
 * Sends through Resend. Without RESEND_API_KEY (local dev, CI builds) the
 * email is logged instead, so importing this module never throws.
 */
async function send(
	kind: string,
	email: { to: string; subject: string; react: ReactElement },
): Promise<EmailResult> {
	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		console.info(`[email] ${kind} (not sent, no RESEND_API_KEY) to ${email.to}: ${email.subject}`);
		return { success: true };
	}

	client ??= new Resend(apiKey);
	try {
		const { error } = await client.emails.send({ from: FROM, ...email });
		if (error) throw new Error(error.message);
		return { success: true };
	} catch (err) {
		console.error(`[email] ${kind} failed:`, err);
		return { success: false, error: `Failed to send ${kind} email` };
	}
}

export async function sendWelcomeEmail(to: string, name: string) {
	return send("welcome", {
		to,
		subject: `Welkom bij ik ben muzikant, ${name}!`,
		react: Welcome({ name, profileUrl: `${BASE_URL}/profiel` }),
	});
}

export async function sendVerifyEmail(to: string, name: string, token: string) {
	const verifyUrl = `${BASE_URL}/verificatie?token=${token}`;
	return send("verify", {
		to,
		subject: "Bevestig je e-mailadres — ik ben muzikant",
		react: VerifyEmail({ name, verifyUrl }),
	});
}

export async function sendPasswordResetEmail(to: string, name: string, token: string) {
	const resetUrl = `${BASE_URL}/wachtwoord-resetten?token=${token}`;
	return send("password-reset", {
		to,
		subject: "Wachtwoord resetten — ik ben muzikant",
		react: PasswordReset({ name, resetUrl }),
	});
}

export async function sendContactMessageEmail(
	to: string,
	senderName: string,
	subject: string,
	body: string,
	senderProfileSlug?: string,
) {
	const profileUrl = senderProfileSlug
		? `${BASE_URL}/profile/${senderProfileSlug}`
		: `${BASE_URL}/leden`;
	return send("contact-message", {
		to,
		subject: `Nieuw bericht van ${senderName}: ${subject}`,
		react: ContactMessage({ senderName, subject, body, profileUrl }),
	});
}

export async function sendNewFollowerEmail(to: string, followerName: string, followerSlug: string) {
	return send("new-follower", {
		to,
		subject: `${followerName} volgt je nu — ik ben muzikant`,
		react: NewFollower({ followerName, profileUrl: `${BASE_URL}/profile/${followerSlug}` }),
	});
}
