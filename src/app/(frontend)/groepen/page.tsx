import { Lock, Globe, Users, MessageSquare, Plus } from "lucide-react";

import { GROUPS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Groepen",
  description:
    "Sluit je aan bij groepen rond genres, regio's en thema's. Pro-leden kunnen eigen groepen aanmaken.",
};

export default function GroepenPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        title="Groepen"
        description="Sluit je aan bij groepen rond genres, regio's en thema's. Pro-leden maken hun eigen groep aan."
      >
        <Button>
          <Plus className="size-4" /> Groep aanmaken
        </Button>
      </PageHeader>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((group) => (
          <Card key={group.id} className="gap-0 overflow-hidden pt-0">
            <div className={cn("h-20", group.accent)} />
            <CardContent className="pt-4">
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="secondary">{group.category}</Badge>
                <Badge variant="outline" className="gap-1">
                  {group.privacy === "public" ? (
                    <>
                      <Globe className="size-3" /> Openbaar
                    </>
                  ) : (
                    <>
                      <Lock className="size-3" /> Besloten
                    </>
                  )}
                </Badge>
              </div>
              <h3 className="font-display text-lg font-semibold">{group.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                {group.description}
              </p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="size-3.5" /> {group.members} leden
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="size-3.5" /> {group.posts} posts
                </span>
              </div>
              <Button variant="outline" className="mt-4 w-full">
                {group.privacy === "public" ? "Word lid" : "Vraag toegang"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
