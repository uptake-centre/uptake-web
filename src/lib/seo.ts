import { getDict, type Lang } from "@/content";
import { BRAND, FACEBOOK_URL, PHONE, SITE_URL } from "./site";

// Structured data for Google: an educational organization with its course.
// Adapted from sondipon-consumer's seoConfig (organization schema).
export function organizationJsonLd(lang: Lang) {
  const t = getDict(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND,
        url: SITE_URL,
        description: t.meta.description,
        telephone: `+${PHONE}`,
        sameAs: [FACEBOOK_URL],
        areaServed: "BD",
      },
      {
        "@type": "Course",
        name: lang === "bn" ? "Live Online English (৭-১৬ বছর)" : "Live Online English (ages 7-16)",
        description: t.levels.body,
        provider: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["en", "bn"],
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "PT4H30M",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
