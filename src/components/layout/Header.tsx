"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ListIcon, PhoneIcon, WhatsappLogoIcon, XIcon } from "@phosphor-icons/react";
import BrandMark from "@/components/ui/BrandMark";
import ThemeToggle from "@/components/layout/ThemeToggle";
import type { Dict, Lang } from "@/content";
import { BRAND, REGISTER_URL, telLink, waLink } from "@/lib/site";

export default function Header({
  t,
  lang,
  altHref,
  onHome = true,
}: {
  t: Dict;
  lang: Lang;
  altHref: string;
  onHome?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const home = `/${lang}`;
  const anchor = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-md">
      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <Link href={home} aria-label={BRAND} onClick={() => setOpen(false)}>
          <BrandMark />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-medium whitespace-nowrap text-ink-soft">
            {t.nav.links.map((l) => (
              <li key={l.id}>
                <a href={anchor(l.id)} className="transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={altHref}
            hrefLang={lang === "bn" ? "en" : "bn"}
            className="rounded-full px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-sunken hover:text-ink"
          >
            {t.nav.switchTo}
          </Link>
          <ThemeToggle label={t.nav.theme} className="hidden sm:grid" />
          <a
            href={telLink()}
            aria-label={t.nav.call}
            className="hidden size-11 place-items-center rounded-full text-ink-soft hover:bg-sunken hover:text-ink sm:grid"
          >
            <PhoneIcon className="size-5" />
          </a>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-secondary hidden !min-h-11 !py-2 md:inline-flex">
            {t.nav.register}
          </a>
          <a
            href={waLink(t.wa.levelCheck)}
            target="_blank"
            rel="noopener"
            className="btn btn-primary hidden !min-h-11 !py-2 md:inline-flex"
          >
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {t.nav.levelCheck}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-sunken xl:hidden"
          >
            {open ? <XIcon className="size-6" /> : <ListIcon className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-[69px] bottom-0 z-40 overflow-y-auto bg-page xl:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-6">
            {t.nav.links.map((l) => (
              <a
                key={l.id}
                href={anchor(l.id)}
                onClick={() => setOpen(false)}
                className="rounded-field px-3 py-3.5 font-display text-xl font-semibold text-ink hover:bg-sunken"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-6 grid gap-3">
              <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn btn-primary">
                <WhatsappLogoIcon weight="fill" className="size-5" />
                {t.hero.primary}
              </a>
              <a href={REGISTER_URL} target="_blank" rel="noopener" onClick={() => setOpen(false)} className="btn btn-secondary">
                {t.nav.register}
              </a>
              <div className="flex gap-3">
                <a href={telLink()} className="btn btn-quiet flex-1">
                  <PhoneIcon className="size-5" />
                  {t.nav.call}
                </a>
                {/* On phones the theme switch lives here, the header is full. */}
                <ThemeToggle label={t.nav.theme} className="grid shrink-0 bg-sunken sm:hidden" />
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
