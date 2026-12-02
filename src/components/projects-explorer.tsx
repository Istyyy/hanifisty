"use client";

import { useMemo, useState } from "react";
import { FolderOpen, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";
import type { ProjectSummary } from "@/lib/projects";

interface ProjectsExplorerProps {
  projects: ProjectSummary[];
  techTags: string[];
  copy: Dictionary["projectsPage"];
  featuredLabel: string;
}

export function ProjectsExplorer({
  projects,
  techTags,
  copy,
  featuredLabel,
}: ProjectsExplorerProps) {
  const [selectedTech, setSelectedTech] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTech =
        selectedTech === "ALL" || project.techStack.includes(selectedTech);
      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.summary.toLowerCase().includes(normalizedQuery) ||
        project.techStack.some((t) => t.toLowerCase().includes(normalizedQuery));
      return matchesTech && matchesQuery;
    });
  }, [projects, selectedTech, query]);

  function handleReset() {
    setSelectedTech("ALL");
    setQuery("");
  }

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground">
          <FolderOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-base font-semibold text-foreground">
          {copy.noProjectsTitle}
        </p>
        <p className="max-w-md text-sm text-muted-foreground">
          {copy.noProjectsDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="pl-10 pr-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={copy.resetFilter}
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter teknologi"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedTech("ALL")}
            aria-pressed={selectedTech === "ALL"}
            className={cn(
              "inline-flex min-h-[38px] items-center rounded-lg border px-3 text-xs font-medium transition-colors",
              selectedTech === "ALL"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-background text-muted-foreground hover:bg-surface-muted hover:text-foreground"
            )}
          >
            {copy.allTech}
          </button>

          {techTags.map((tag) => {
            const active = selectedTech === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTech(active ? "ALL" : tag)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-lg border px-3 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          {copy.showingCount.replace("{count}", String(filtered.length))}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
          <p className="text-sm font-medium text-foreground">{copy.emptyState}</p>
          <Button type="button" variant="secondary" size="sm" onClick={handleReset}>
            {copy.resetFilter}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredLabel={featuredLabel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
