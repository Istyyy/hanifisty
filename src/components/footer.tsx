import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { siteConfig, type SocialLink } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";

interface FooterProps {
  footer: Dictionary["footer"];
}

function renderSocialIcon(icon: SocialLink["icon"]) {
  switch (icon) {
    case "github":
      return <FaGithub className="h-4 w-4" aria-hidden="true" />;
    case "linkedin":
      return <FaLinkedin className="h-4 w-4" aria-hidden="true" />;
    case "x":
      return <FaXTwitter className="h-4 w-4" aria-hidden="true" />;
    case "instagram":
      return <FaInstagram className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer({ footer }: FooterProps) {
  const activeSocials = siteConfig.socials.filter(
    (item) => item.enabled && item.href.trim().length > 0
  );
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            © {year} {siteConfig.displayName}. {footer.rights}
          </p>
          <p className="text-xs text-muted-foreground">{footer.builtWith}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${siteConfig.publicEmail}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 text-sm text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{siteConfig.publicEmail}</span>
          </a>

          {activeSocials.map((social) => (
            <Link
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {renderSocialIcon(social.icon)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
