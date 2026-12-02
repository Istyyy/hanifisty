import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, GitFork } from "lucide-react";
import { MdxContent } from "@/components/mdx-content";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  if (!siteConfig.features.showProjects) {
    return [];
  }
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  if (!siteConfig.features.showProjects) {
    return {};
  }
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      images: [
        {
          url: project.thumbnail,
          width: 800,
          height: 450,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  if (!siteConfig.features.showProjects) {
    notFound();
  }

  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const dict = getDictionary(DEFAULT_LOCALE);
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <div>
        <Link
          href="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.projectDetail.backToProjects}</span>
        </Link>
      </div>

      <header className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">
              {dict.projectDetail.roleLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {project.role}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">
              {dict.projectDetail.yearLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {project.year}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">
              {dict.projectDetail.stackLabel}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        </div>

        {(project.demoUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "primary" }))}
              >
                <span>{dict.projectDetail.liveDemo}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                <GitFork className="h-4 w-4" aria-hidden="true" />
                <span>{dict.projectDetail.sourceCode}</span>
              </a>
            )}
          </div>
        )}
      </header>

      <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
        <Image
          src={project.thumbnail}
          alt={`Tampilan utama ${project.title}`}
          width={800}
          height={450}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <section>
        <MdxContent source={project.content} />
      </section>

      {project.gallery.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            {dict.projectDetail.galleryTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.gallery.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className="overflow-hidden rounded-xl border border-border bg-surface-muted"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.title} cuplikan ${idx + 1}`}
                  width={800}
                  height={450}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Navigasi antar proyek"
        className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
      >
        {previous ? (
          <Link href={`/projects/${previous.slug}`} className="group block">
            <Card className="flex h-full flex-col justify-between gap-2 p-4 transition-colors group-hover:border-accent/50">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.projectDetail.previousProject}
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-accent">
                {previous.title}
              </span>
            </Card>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link href={`/projects/${next.slug}`} className="group block sm:text-right">
            <Card className="flex h-full flex-col justify-between gap-2 p-4 transition-colors group-hover:border-accent/50">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:justify-end">
                {dict.projectDetail.nextProject}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-foreground group-hover:text-accent">
                {next.title}
              </span>
            </Card>
          </Link>
        )}
      </nav>
    </article>
  );
}
