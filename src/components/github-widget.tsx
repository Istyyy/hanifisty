"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarked, ExternalLink, Star, Users } from "lucide-react";
import { Card, Skeleton } from "@/components/ui/primitives";
import type { Dictionary } from "@/lib/i18n";

interface GitHubStatsResponse {
  available: boolean;
  username?: string;
  profileUrl?: string;
  publicRepos?: number;
  followers?: number;
  totalStars?: number;
}

interface GitHubWidgetProps {
  copy: Dictionary["githubWidget"];
}

export function GitHubWidget({ copy }: GitHubWidgetProps) {
  const [data, setData] = useState<GitHubStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/proxy/github")
      .then((res) => (res.ok ? res.json() : { available: false }))
      .then((json: GitHubStatsResponse) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setData({ available: false });
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <Card className="p-5">
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" />
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </Card>
    );
  }

  if (!data?.available) {
    return null;
  }

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-foreground">{copy.title}</h3>
        </div>
        {data.profileUrl && (
          <Link
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            <span>{copy.viewProfile}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <BookMarked className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{copy.repos}</span>
          </div>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {data.publicRepos ?? "--"}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{copy.followers}</span>
          </div>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {data.followers ?? "--"}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{copy.stars}</span>
          </div>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {data.totalStars ?? "--"}
          </p>
        </div>
      </div>
    </Card>
  );
}
