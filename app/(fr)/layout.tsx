import SiteLayout, { getMetadata } from "../site-layout";

export const metadata = getMetadata("fr");

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="fr">{children}</SiteLayout>;
}
