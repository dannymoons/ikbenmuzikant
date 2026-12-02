import { revalidatePath, revalidateTag } from "next/cache";

export const CACHE_TAGS = { profiles: "profiles", ads: "ads" } as const;

/**
 * Revalidates cached pages after a CMS write. Payload also runs outside Next
 * (seed script, tests, migrations), where these calls throw; that is fine.
 */
export function revalidate({ tags = [], paths = [] }: { tags?: string[]; paths?: string[] }) {
  try {
    for (const tag of tags) revalidateTag(tag, "max");
    for (const path of paths) revalidatePath(path);
  } catch {
    // Not inside a Next.js request: nothing is cached to invalidate.
  }
}
