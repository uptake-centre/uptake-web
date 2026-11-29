import type { MetadataRoute } from "next";
import { DEFAULT_LANG, LANGS } from "@/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LANGS.flatMap((lang) => [
    {
      url: `${SITE_URL}/${lang}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: lang === DEFAULT_LANG ? 1 : 0.9,
      alternates: {
        languages: { bn: `${SITE_URL}/bn`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/${DEFAULT_LANG}` },
      },
    },
    { url: `${SITE_URL}/${lang}/register`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
  ]);
}
