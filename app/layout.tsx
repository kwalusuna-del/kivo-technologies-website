import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://kivotechnologies.co.ke"),
  title: { default: "KIVO Technologies | Building Tomorrow, Today", template: "%s | KIVO Technologies" },
  description: "KIVO Technologies empowers businesses and individuals through software development, business systems, IT services, networking infrastructure and digital innovation in Kenya.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://kivotechnologies.co.ke", siteName: "KIVO Technologies", title: "KIVO Technologies | Building Tomorrow, Today", description: "Technology that moves your world forward." },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  twitter: { card: "summary_large_image", title: "KIVO Technologies | Building Tomorrow, Today", description: "Technology that moves your world forward." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "Organization", name: "KIVO Technologies", url: "https://kivotechnologies.co.ke", slogan: "Building Tomorrow, Today.", description: "Software development, IT solutions, business systems, networking infrastructure and digital innovation." };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><SiteHeader />{children}<SiteFooter /></body></html>;
}
