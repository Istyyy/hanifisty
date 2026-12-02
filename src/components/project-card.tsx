import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/primitives";
import type { ProjectSummary } from "@/lib/projects";

interface ProjectCardProps {
  project: ProjectSummary;
  featuredLabel?: string;
}

export function ProjectCard({ project, featuredLabel }: ProjectCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-muted">
          <Image
            src={project.thumbnail}
            alt={`Pratinjau proyek ${project.title}`}
            width={800}
            height={450}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {project.featured && featuredLabel && (
            <div className="absolute top-3 left-3">
              <Badge variant="accent" className="bg-background/85 backdrop-blur-sm">
                {featuredLabel}
              </Badge>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>

            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.techStack.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 4 && (
              <Badge variant="outline">+{project.techStack.length - 4}</Badge>
            )}
          </div>
        </div>
      </Link>
    </Card>
  );
}
