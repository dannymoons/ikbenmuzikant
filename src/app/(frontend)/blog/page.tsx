import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";

import { BLOG } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Blog",
  description: "Tips, verhalen en nieuws voor muzikanten.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = BLOG;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        title="Blog"
        description="Tips, verhalen en nieuws om je verder te helpen als muzikant."
      />

      {/* Featured */}
      <Link href={`/blog/${featured.slug}`} className="group">
        <Card className="mb-10 gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md md:flex-row md:items-stretch">
          <div className={cn("h-48 md:w-2/5", featured.accent)} />
          <CardContent className="flex flex-col justify-center py-6 md:w-3/5">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{featured.category}</Badge>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3.5" /> {featured.readingMins} min
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold group-hover:text-primary">
              {featured.title}
            </h2>
            <p className="mt-2 text-muted-foreground">{featured.excerpt}</p>
            <p className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
              Lees verder <ArrowRight className="size-4" />
            </p>
          </CardContent>
        </Card>
      </Link>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <Card className="h-full gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md">
              <div className={cn("h-36", post.accent)} />
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{post.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="size-3.5" /> {post.readingMins} min
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {formatDate(post.date)}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
