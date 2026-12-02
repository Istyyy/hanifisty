import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: dict.meta.defaultTitle,
    template: dict.meta.titleTemplate,
  },
  description: dict.meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: DEFAULT_LOCALE === "id" ? "id_ID" : "en_US",
    url: siteUrl,
    siteName: siteConfig.displayName,
    title: dict.meta.defaultTitle,
    description: dict.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.defaultTitle,
    description: dict.meta.description,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var useDark = saved !== 'light';
    var root = document.documentElement;
    if (useDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeSocialUrls = siteConfig.socials
    .filter((s) => s.enabled && s.href)
    .map((s) => s.href);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.displayName,
        url: siteUrl,
        description: dict.meta.description,
        inLanguage: DEFAULT_LOCALE,
      },
      {
        "@type": "Person",
        name: siteConfig.displayName,
        jobTitle: siteConfig.role[DEFAULT_LOCALE],
        url: siteUrl,
        email: `mailto:${siteConfig.publicEmail}`,
        ...(activeSocialUrls.length > 0 ? { sameAs: activeSocialUrls } : {}),
      },
    ],
  };

  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;
  const umamiUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;

  return (
    <html lang={DEFAULT_LOCALE} className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
        >
          Lewati ke konten utama
        </a>

        <Header
          displayName={siteConfig.displayName}
          nav={dict.nav}
          showProjects={siteConfig.features.showProjects}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer footer={dict.footer} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {analyticsId && umamiUrl && (
          <Script
            src={umamiUrl}
            data-website-id={analyticsId}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
