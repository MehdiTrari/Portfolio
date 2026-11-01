import SiteLayout, { getMetadata } from "../site-layout";

export const metadata = getMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
