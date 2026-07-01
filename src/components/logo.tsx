import Link from "next/link";
import { Music4 } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-display", className)}
      aria-label="ik ben muzikant - home"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Music4 className="size-5" />
      </span>
      <span className="text-lg font-bold leading-tight tracking-tight">
        ik ben <span className="text-primary">muzikant</span>
      </span>
    </Link>
  );
}
