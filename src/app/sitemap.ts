import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    ...(siteConfig.features.showProjects
      ? [{ url: `${siteUrl}/projects`, changeFrequency: "weekly" as const, priority: 0.9 }]
      : []),
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = siteConfig.features.showProjects
    ? getAllProjects().map((project) => ({
        url: `${siteUrl}/projects/${project.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      }))
    : [];

  return [...staticRoutes, ...projectRoutes];
}
