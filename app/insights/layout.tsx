import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata("Private Website Insights", "Private KIVO website traffic and visitor geography dashboard.", "/insights"),
  robots: { index: false, follow: false, noarchive: true },
};

export default function InsightsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
