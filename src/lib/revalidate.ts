import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";

export const CACHE_TAGS = { profiles: "profiles", ads: "ads" } as const;

/**
 * `unstable_cache` in production only. In dev the cache outlives restarts and
 * writes from scripts (seed, import) cannot clear it, so lists would look empty
 * or stale. Dev always reads the database.
 */
export function cached<Args extends unknown[], Result>(
  fn: (...args: Args) => Promise<Result>,
  key: string,
  options: { tags: string[]; revalidate: number }
): (...args: Args) => Promise<Result> {
  return process.env.NODE_ENV === "production" ? unstable_cache(fn, [key], options) : fn;
}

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
