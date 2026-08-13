import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth-actions";
import { getMyProfile, getTaxonomyOptions } from "@/lib/profile-actions";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Profiel bewerken" };

export default async function ProfielBewerkenPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const profile = await getMyProfile();
  if (!profile) redirect("/inloggen");

  const taxonomies = await getTaxonomyOptions();

  return <ProfileForm profile={profile} taxonomies={taxonomies} />;
}
