import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "./site-config";
import type { Locale } from "./content";

export function getMetadata(locale: Locale): Metadata {
  const description = siteConfig.descriptions[locale];
  const path = locale === "fr" ? "/" : "/en";
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    alternates: {
      canonical: path,
      languages: { fr: "/", en: "/en", "x-default": "/" },
    },
    icons: {
      icon: "/portfolio-mark.svg",
    },
    openGraph: {
      type: "website",
      url: `${siteConfig.siteUrl}${path}`,
      siteName: siteConfig.name,
      title: siteConfig.title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? "en_GB" : "fr_FR",
    },
    twitter: {
      card: "summary",
      title: siteConfig.title,
      description,
    },
  };
}

const themeScript = `
(() => {
  try {
    const storedTheme = localStorage.getItem("theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : preferredTheme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function SiteLayout({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
