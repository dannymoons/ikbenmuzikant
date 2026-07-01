import type { Metadata } from "next";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = { title: "Wachtwoord vergeten" };

export default function WachtwoordVergetenPage() {
  return <ForgotPasswordForm />;
}
