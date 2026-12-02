import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Compass, MapPin } from "lucide-react";
import { SkillIcon } from "@/components/skill-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { experiences, siteConfig, skillGroups } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dict.nav.about,
  description: dict.aboutPage.subtitle,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      {/* Intro */}
      <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.aboutPage.title}
          </h1>
          <p className="text-lg font-medium text-accent">
            {dict.aboutPage.subtitle}
          </p>
          <div className="space-y-3 pt-1">
            {siteConfig.fullBio[DEFAULT_LOCALE].map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
            <Card className="p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.aboutPage.locationLabel}</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.location[DEFAULT_LOCALE]}
              </p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.aboutPage.focusLabel}</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.focus[DEFAULT_LOCALE]}
              </p>
            </Card>
          </div>
        </div>

        <div className="flex justify-center md:col-span-4 md:justify-end">
          <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-border bg-surface p-3">
            <Image
              src={siteConfig.avatarUrl}
              alt={dict.hero.avatarAlt}
              width={400}
              height={400}
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-accent" aria-hidden="true" />
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {dict.aboutPage.experienceTitle}
          </h2>
        </div>

        <ol className="relative space-y-6 border-l border-border pl-6">
          {experiences.map((exp) => (
            <li key={`${exp.company}-${exp.period.en}`} className="relative">
              <span
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background"
                aria-hidden="true"
              />
              <Card className="p-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="text-base font-semibold text-foreground">
                    {exp.role[DEFAULT_LOCALE]}
                  </h3>
                  <Badge variant="accent">{exp.period[DEFAULT_LOCALE]}</Badge>
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {exp.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.summary[DEFAULT_LOCALE]}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Full Skills */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {dict.aboutPage.skillsTitle}
        </h2>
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

      <div className="flex flex-wrap gap-3">
        {siteConfig.features.showProjects ? (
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
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "primary" }))}
          >
            <span>{dict.hero.ctaContact}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
