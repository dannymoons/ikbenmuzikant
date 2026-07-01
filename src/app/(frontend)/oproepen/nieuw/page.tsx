import type { Metadata } from "next";
import { NewAdForm } from "./new-ad-form";

export const metadata: Metadata = { title: "Nieuwe oproep plaatsen" };

export default function NieuweOproepPage() {
  return <NewAdForm />;
}
