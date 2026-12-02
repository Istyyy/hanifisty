import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

export const projectFrontmatterSchema = z.object({
  title: z.string().min(2),
  summary: z.string().min(10).max(240),
  year: z.number().int().min(2000).max(2100),
  role: z.string().min(2),
  techStack: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  thumbnail: z.string().min(1),
  gallery: z.array(z.string().min(1)).optional().default([]),
  demoUrl: z.string().url().optional().or(z.literal("")),
  repoUrl: z.string().url().optional().or(z.literal("")),
  order: z.number().int().optional(),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export interface ProjectSummary extends ProjectFrontmatter {
  slug: string;
}

export interface ProjectDetail extends ProjectSummary {
  content: string;
}

function getProjectFiles(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));
}

function parseProjectFile(fileName: string): ProjectDetail {
  const slug = fileName.replace(/\.mdx?$/, "");
  const fullPath = path.join(PROJECTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const parsed = projectFrontmatterSchema.parse(data);

  return {
    slug,
    ...parsed,
    demoUrl: parsed.demoUrl || undefined,
    repoUrl: parsed.repoUrl || undefined,
    content,
  };
}

/** Return all projects sorted newest year first, then explicit order / title. */
export function getAllProjects(): ProjectSummary[] {
  const projects = getProjectFiles().map((file) => {
    const { content: _content, ...summary } = parseProjectFile(file);
    void _content;
    return summary;
  });

  return projects.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });
}

export function getFeaturedProjects(limit = 6): ProjectSummary[] {
  return getAllProjects()
    .filter((project) => project.featured)
    .slice(0, limit);
}

export function getProjectBySlug(slug: string): ProjectDetail | null {
  const mdxPath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const mdPath = path.join(PROJECTS_DIR, `${slug}.md`);

  if (fs.existsSync(mdxPath)) {
    return parseProjectFile(`${slug}.mdx`);
  }
  if (fs.existsSync(mdPath)) {
    return parseProjectFile(`${slug}.md`);
  }
  return null;
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectSummary | null;
  next: ProjectSummary | null;
} {
  const all = getAllProjects();
  const index = all.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? all[index - 1] : null,
    next: index < all.length - 1 ? all[index + 1] : null,
  };
}

export function getAllTechTags(projects: ProjectSummary[]): string[] {
  const set = new Set<string>();
  for (const project of projects) {
    for (const tech of project.techStack) {
      set.add(tech);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
