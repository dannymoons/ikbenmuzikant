"use server";

import { Resend } from "resend";
import { ContactMessage } from "@/components/email/contact-message";
import { Welcome } from "@/components/email/welcome";
import { NewFollower } from "@/components/email/new-follower";
import { PasswordReset } from "@/components/email/password-reset";
import { VerifyEmail } from "@/components/email/verify-email";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = `${process.env.RESEND_FROM_NAME ?? "Ik Ben Muzikant"} <${process.env.RESEND_FROM_ADDRESS ?? "noreply@ikbenmuzikant.nl"}>`;

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000";

type EmailResult = { success: boolean; error?: string };

export async function sendWelcomeEmail(
	to: string,
	name: string,
): Promise<EmailResult> {
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: `Welkom bij ik ben muzikant, ${name}!`,
			react: Welcome({ name, profileUrl: `${BASE_URL}/profiel` }),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] welcome failed:", err);
		return { success: false, error: "Failed to send welcome email" };
	}
}

export async function sendVerifyEmail(
	to: string,
	name: string,
	token: string,
): Promise<EmailResult> {
	const verifyUrl = `${BASE_URL}/verificatie?token=${token}`;
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: "Bevestig je e-mailadres — ik ben muzikant",
			react: VerifyEmail({ name, verifyUrl }),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] verify failed:", err);
		return { success: false, error: "Failed to send verification email" };
	}
}

export async function sendPasswordResetEmail(
	to: string,
	name: string,
	token: string,
): Promise<EmailResult> {
	const resetUrl = `${BASE_URL}/wachtwoord-resetten?token=${token}`;
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: "Wachtwoord resetten — ik ben muzikant",
			react: PasswordReset({ name, resetUrl }),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] password-reset failed:", err);
		return { success: false, error: "Failed to send password reset email" };
	}
}

export async function sendContactMessageEmail(
	to: string,
	senderName: string,
	subject: string,
	body: string,
	senderProfileSlug?: string,
): Promise<EmailResult> {
	const profileUrl = senderProfileSlug
		? `${BASE_URL}/profile/${senderProfileSlug}`
		: `${BASE_URL}/leden`;
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: `Nieuw bericht van ${senderName}: ${subject}`,
			react: ContactMessage({ senderName, subject, body, profileUrl }),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] contact-message failed:", err);
		return { success: false, error: "Failed to send contact message email" };
	}
}

export async function sendNewFollowerEmail(
	to: string,
	followerName: string,
	followerSlug: string,
): Promise<EmailResult> {
	const profileUrl = `${BASE_URL}/profile/${followerSlug}`;
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: `${followerName} volgt je nu — ik ben muzikant`,
			react: NewFollower({ followerName, profileUrl }),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] new-follower failed:", err);
		return { success: false, error: "Failed to send follower email" };
	}
}

/**
 * Send a test email to verify the Resend integration works.
 * Sends one of each template type to the specified address.
 */
export async function sendTestEmail(
	to = "info@moonsio.nl",
): Promise<EmailResult> {
	try {
		await resend.emails.send({
			from: FROM,
			to,
			subject: "[TEST] ik ben muzikant — E-mail test",
			react: Welcome({
				name: "Test Muzikant",
				profileUrl: `${BASE_URL}/profiel`,
			}),
		});
		return { success: true };
	} catch (err) {
		console.error("[email] test failed:", err);
		return {
			success: false,
			error: err instanceof Error ? err.message : "Unknown error",
		};
	}
}
