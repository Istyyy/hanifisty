import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderOpen, MapPin, Sparkles } from "lucide-react";
import { GitHubWidget } from "@/components/github-widget";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ScrambleText } from "@/components/scramble-text";
import { SkillIcon } from "@/components/skill-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { siteConfig, skillGroups } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import { getFeaturedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const dict = getDictionary(DEFAULT_LOCALE);
  const showProjects = siteConfig.features.showProjects;
  const featuredProjects = showProjects ? getFeaturedProjects(6) : [];

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.hero.badge}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {dict.hero.greeting}{" "}
              <span className="text-accent">{siteConfig.displayName}</span>
            </h1>
            <p className="text-xl font-semibold text-foreground/90 sm:text-2xl">
              <ScrambleText text={dict.hero.role} />
            </p>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.hero.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {showProjects ? (
              <>
                <Link
                  href="/projects"
                  className={cn(buttonVariants({ variant: "primary" }))}
                >
                  <span>{dict.hero.ctaProjects}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className={cn(buttonVariants({ variant: "secondary" }))}
                >
                  <span>{dict.hero.ctaContact}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ variant: "primary" }))}
                >
                  <span>{dict.hero.ctaContact}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/about"
                  className={cn(buttonVariants({ variant: "secondary" }))}
                >
                  <span>{dict.nav.about}</span>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-sm">
            <Image
              src={siteConfig.avatarUrl}
              alt={dict.hero.avatarAlt}
              width={400}
              height={400}
              priority
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Dashboard-style About + GitHub Activity */}
      <Reveal>
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="flex flex-col justify-between gap-5 p-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                  {dict.aboutSection.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {siteConfig.location[DEFAULT_LOCALE]}
                </span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {dict.aboutSection.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {siteConfig.shortBio[DEFAULT_LOCALE]}
              </p>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <span>{dict.aboutSection.readMore}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Card>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <GitHubWidget copy={dict.githubWidget} />
            <Card className="p-5">
              <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                {dict.aboutPage.focusLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {siteConfig.focus[DEFAULT_LOCALE]}
              </p>
            </Card>
          </div>
        </section>
      </Reveal>

      {/* Skills Section */}
      <Reveal>
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold tracking-wider text-accent uppercase">
              {dict.skillsSection.eyebrow}
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {dict.skillsSection.title}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {dict.skillsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {skillGroups.map((group) => (
              <Card key={group.category.en} className="p-5">
                <h3 className="mb-4 text-sm font-semibold text-foreground">
                  {group.category[DEFAULT_LOCALE]}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <Badge className="gap-1.5 px-3 py-1.5">
                        <SkillIcon name={skill.icon} />
                        <span>{skill.name}</span>
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Featured Projects */}
      {showProjects && (
        <Reveal>
          <section id="projects" className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                  {dict.projectsSection.eyebrow}
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {dict.projectsSection.title}
                </h2>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {dict.projectsSection.subtitle}
                </p>
              </div>

              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                <span>{dict.projectsSection.viewAll}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-border bg-surface/60 px-6 py-12 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground">
                  <FolderOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {dict.projectsPage.noProjectsTitle}
                </p>
                <p className="max-w-md text-sm text-muted-foreground">
                  {dict.projectsPage.noProjectsDescription}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    featuredLabel={dict.projectsSection.featuredBadge}
                  />
                ))}
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* Bottom Contact CTA */}
      <Reveal>
        <Card className="flex flex-col items-start justify-between gap-6 border-accent/25 bg-gradient-to-br from-surface to-accent-soft/40 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {dict.ctaSection.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {dict.ctaSection.description}
            </p>
          </div>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "primary" }), "shrink-0")}
          >
            <span>{dict.ctaSection.button}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Card>
      </Reveal>
    </div>
  );
}
