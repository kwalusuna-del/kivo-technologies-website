import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnalyticsTracker } from "@/components/analytics-tracker";

const siteUrl = "https://kivotechnologies.co.ke";
const siteName = "KIVO Technologies";
const siteDescription =
  "KIVO Technologies delivers software development, business systems, IT support and networking solutions in Kenya. Building Tomorrow, Today.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KIVO Technologies | Software, IT & Network Engineering in Kenya",
    template: "%s | KIVO Technologies",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  applicationName: siteName,
  category: "technology",
  keywords: [
    "KIVO Technologies",
    "technology company Kenya",
    "software development Kenya",
    "website design and development Kenya",
    "business management systems",
    "IT support Kenya",
    "computer maintenance",
    "network installation Kenya",
    "fibre optic networking",
    "wireless networking",
    "business automation",
    "digital solutions",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName,
    title: "KIVO Technologies — Building Tomorrow, Today",
    description: "Software, business systems, IT support and fibre & network engineering. Practical technology that moves Kenyan businesses forward.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "KIVO Technologies — Building Tomorrow, Today" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KIVO Technologies | Building Tomorrow, Today",
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=4", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/kivo-brand.svg`,
      image: `${siteUrl}/kivo-brand.svg`,
      slogan: "Building Tomorrow, Today.",
      description:
        "A technology company providing software development, IT solutions, business systems, networking infrastructure and digital innovation.",
      areaServed: { "@type": "Country", name: "Kenya" },
      knowsAbout: [
        "Software development",
        "Website design and development",
        "Business management systems",
        "IT support and maintenance",
        "Computer networking",
        "Fibre-optic infrastructure",
        "Wireless networking",
        "Systems integration and automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en-KE",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        <AnalyticsTracker />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
