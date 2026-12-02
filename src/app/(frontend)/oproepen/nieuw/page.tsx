import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth-actions";
import { getTaxonomyOptions } from "@/lib/profile-actions";
import { NewAdForm } from "./new-ad-form";

export const metadata: Metadata = { title: "Nieuwe oproep plaatsen" };

export default async function NieuweOproepPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const taxonomies = await getTaxonomyOptions();

  return <NewAdForm taxonomies={taxonomies} />;
}
