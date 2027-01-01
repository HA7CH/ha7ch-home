import type { MetadataRoute } from "next";

const BASE_URL = "https://ha7ch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/SKILL.md`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/ai-native-company`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0
    },
    {
      url: `${BASE_URL}/llms.txt`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6
    },
    {
      url: `${BASE_URL}/llms-full.txt`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6
    },
    {
      url: `${BASE_URL}/rednote`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4
    }
  ];

  const departmentRoutes: MetadataRoute.Sitemap = ["about", "contact", "privacy", "docs", "agent-instructions.md", "academy", "academy/executive-ai-camp", "hcn", "hdc", "hdc/diagnosis", "anc-fund", "wechat"].map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8
  }));
  return [...staticRoutes, ...departmentRoutes];
}

