import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Card } from "@/components/ui/primitives";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";

const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dict.contactPage.title,
  description: dict.contactPage.subtitle,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const activeSocials = siteConfig.socials.filter(
    (item) => item.enabled && item.href.trim().length > 0
  );

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.contactPage.title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          {dict.contactPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm copy={dict.contactPage} />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <Card className="space-y-3 p-6">
            <h2 className="text-lg font-semibold text-foreground">
              {dict.contactPage.directTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {dict.contactPage.directDescription}
            </p>
            <a
              href={`mailto:${siteConfig.publicEmail}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{siteConfig.publicEmail}</span>
            </a>
          </Card>

          <Card className="space-y-3 p-6">
            <h2 className="text-lg font-semibold text-foreground">
              {dict.contactPage.socialsTitle}
            </h2>
            {activeSocials.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {dict.contactPage.socialsSoon}
              </p>
            ) : (
              <ul className="space-y-2">
                {activeSocials.map((social) => (
                  <li key={social.name}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>{social.name}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
