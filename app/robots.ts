import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://kivotechnologies.co.ke/sitemap.xml",
    host: "https://kivotechnologies.co.ke",
  };
}
