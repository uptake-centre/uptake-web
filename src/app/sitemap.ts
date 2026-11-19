import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["bn", "en"].flatMap((lang) => [
    {
      url: `${SITE_URL}/${lang}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: lang === "bn" ? 1 : 0.9,
      alternates: { languages: { bn: `${SITE_URL}/bn`, en: `${SITE_URL}/en` } },
    },
    { url: `${SITE_URL}/${lang}/register`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
  ]);
}
