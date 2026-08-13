import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth-actions";
import { MEMBERS } from "@/lib/data";

export default async function ProfileIndex() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/profiel");
  }

  // Fallback for unauthenticated users: show a representative profile
  redirect(`/profile/${MEMBERS[0].slug}`);
}
