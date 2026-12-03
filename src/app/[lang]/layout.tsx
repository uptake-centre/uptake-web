import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Noto_Sans_Bengali } from "next/font/google";
import "../globals.css";
import { DEFAULT_LANG, getDict, isLang, LANGS } from "@/content";
import { BRAND, SITE_URL } from "@/lib/site";
import { organizationJsonLd } from "@/lib/seo";
import Analytics from "@/components/layout/Analytics";

// One variable font for headings and body, Bangla and Latin.
const noto = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: "variable",
  variable: "--font-body",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  // Light by default; the browser bar matches the cyan hero.
  themeColor: "#22b8d6",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s | ${BRAND}` },
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: `/${lang}`,
      languages: { bn: "/bn", en: "/en", "x-default": `/${DEFAULT_LANG}` },
    },
    openGraph: {
      type: "website",
      locale: lang === "bn" ? "bn_BD" : "en_US",
      url: `/${lang}`,
      siteName: BRAND,
      title: t.meta.title,
      description: t.meta.description,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={noto.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Light is the default. Apply a saved dark choice before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(lang)) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
