import type { Metadata } from "next";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Gratis inschrijven" };

export default function AanmeldenPage() {
  return <RegisterForm />;
}
