import { redirect } from "next/navigation";

import { MEMBERS } from "@/lib/data";

// Preview entry point: show a representative profile.
export default function ProfileIndex() {
  redirect(`/profile/${MEMBERS[0].slug}`);
}
