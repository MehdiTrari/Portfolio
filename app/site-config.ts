import { profile } from "./profile";

const defaultSiteUrl = "https://mehditrari.com";

function normalizeSiteUrl(value: string) {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;
  return normalizeSiteUrl(configuredUrl);
}

export const siteConfig = {
  name: profile.name,
  title: "Mehdi Trari | Portfolio",
  descriptions: {
    fr: "Mehdi Trari, développeur PHP/Symfony et full-stack, diplômé du Master Cyber de l’Université Catholique de Lille. Actuellement en recherche d’emploi.",
    en: "Mehdi Trari, PHP/Symfony and full-stack developer with a Master’s in Cybersecurity from Université Catholique de Lille. Open to work.",
  },
  location: profile.location,
  canonicalHost: "mehditrari.com",
  siteUrl: getSiteUrl(),
};
