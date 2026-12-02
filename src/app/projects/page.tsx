import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import { getAllProjects, getAllTechTags } from "@/lib/projects";

const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dict.projectsPage.title,
  description: dict.projectsPage.description,
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  if (!siteConfig.features.showProjects) {
    notFound();
  }

  const projects = getAllProjects();
  const techTags = getAllTechTags(projects);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.projectsPage.title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          {dict.projectsPage.description}
        </p>
      </div>

      <ProjectsExplorer
        projects={projects}
        techTags={techTags}
        copy={dict.projectsPage}
        featuredLabel={dict.projectsSection.featuredBadge}
      />
    </div>
  );
}
