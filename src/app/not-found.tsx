import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  const dict = getDictionary(DEFAULT_LOCALE);

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent-soft text-accent">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold tracking-widest text-accent uppercase">
        {dict.notFound.code}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {dict.notFound.title}
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        {dict.notFound.description}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "primary" }))}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.notFound.backHome}</span>
        </Link>
        {siteConfig.features.showProjects && (
          <Link
            href="/projects"
            className={cn(buttonVariants({ variant: "secondary" }))}
          >
            <span>{dict.notFound.viewProjects}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
