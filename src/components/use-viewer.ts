"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export type Viewer = { id: string; name: string; profileId: string | null };

// One request per navigation, shared by every component that asks.
let cached: { path: string; request: Promise<Viewer | null> } | null = null;

function fetchViewer(path: string): Promise<Viewer | null> {
  if (cached?.path === path) return cached.request;
  const request = fetch("/api/users/me?depth=0", { credentials: "same-origin", cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { user?: { id: string; name?: string; profile?: string | null } } | null) =>
      data?.user
        ? { id: data.user.id, name: data.user.name ?? "", profileId: data.user.profile ?? null }
        : null
    )
    .catch(() => null);
  cached = { path, request };
  return request;
}

/**
 * The signed-in member, resolved in the browser. Keeping the session out of
 * server rendering lets public pages be static and cached at the edge.
 * Re-checked on navigation, so login and logout redirects update the header.
 * `undefined` while loading, `null` when signed out.
 */
export function useViewer(): Viewer | null | undefined {
  const pathname = usePathname();
  const [viewer, setViewer] = React.useState<Viewer | null | undefined>(undefined);
  React.useEffect(() => {
    let alive = true;
    fetchViewer(pathname).then((v) => alive && setViewer(v));
    return () => {
      alive = false;
    };
  }, [pathname]);
  return viewer;
}
