import type { MetadataRoute } from "next";

const siteUrl = "https://kivotechnologies.co.ke";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "services", priority: 0.9, changeFrequency: "monthly" },
    { path: "solutions", priority: 0.85, changeFrequency: "monthly" },
    { path: "about", priority: 0.8, changeFrequency: "monthly" },
    { path: "contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "quote", priority: 0.8, changeFrequency: "monthly" },
    { path: "services/digital-solutions", priority: 0.75, changeFrequency: "monthly" },
    { path: "services/business-systems", priority: 0.75, changeFrequency: "monthly" },
    { path: "services/it-support", priority: 0.75, changeFrequency: "monthly" },
    { path: "services/networking", priority: 0.75, changeFrequency: "monthly" },
    { path: "services/digital-support", priority: 0.75, changeFrequency: "monthly" },
    { path: "projects", priority: 0.65, changeFrequency: "monthly" },
    { path: "privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: path ? `${siteUrl}/${path}` : siteUrl,
    changeFrequency,
    priority,
  }));
}
