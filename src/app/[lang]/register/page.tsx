import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, CheckIcon } from "@phosphor-icons/react/ssr";
import { DEFAULT_LANG, getDict, isLang } from "@/content";
import { SCHEDULE_SLOTS } from "@/content/courses";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RegistrationForm from "@/components/form/RegistrationForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  return {
    title: t.form.title,
    description: t.form.intro,
    alternates: {
      canonical: `/${lang}/register`,
      languages: { bn: "/bn/register", en: "/en/register", "x-default": `/${DEFAULT_LANG}/register` },
    },
  };
}

export default async function RegisterPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const altHref = lang === "bn" ? "/en/register" : "/bn/register";

  return (
    <>
      <Header t={t} lang={lang} altHref={altHref} onHome={false} />
      <main className="container-page grid gap-10 py-10 md:py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Link href={`/${lang}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink-mute hover:text-ink">
            <ArrowLeftIcon className="size-4" />
            {t.form.back}
          </Link>
          <h1 className="mt-6 font-display text-3xl leading-tight font-semibold text-ink md:text-4xl">{t.form.title}</h1>
          <p className="lead mt-4">{t.form.intro}</p>
          <ul className="mt-8 grid gap-3">
            {t.form.trust.map((item) => (
              <li key={item} className="flex items-center gap-3 font-medium text-ink">
                <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <CheckIcon weight="bold" className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
        <RegistrationForm f={t.form} slots={SCHEDULE_SLOTS.map((s) => s.name)} lang={lang} waMessage={t.wa.book} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
