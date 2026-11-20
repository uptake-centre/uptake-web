import Link from "next/link";
import { FacebookLogoIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import BrandMark from "@/components/ui/BrandMark";
import type { Dict, Lang } from "@/content";
import { BRAND, displayPhone, displayWhatsApp, FACEBOOK_URL, telLink, waLink } from "@/lib/site";

export default function Footer({ t, lang }: { t: Dict; lang: Lang }) {
  const home = `/${lang}`;
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <BrandMark />
          <p className="mt-4 text-ink-soft">{t.footer.tagline}</p>
          <p className="mt-6 text-sm text-ink-mute">{t.footer.hours}</p>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold text-ink">{t.nav.links[4].label}</h2>
          <ul className="mt-4 grid gap-3 text-ink-soft">
            <li>
              <a href={telLink()} className="inline-flex items-center gap-2.5 hover:text-ink">
                <PhoneIcon weight="fill" className="size-5 text-accent" />
                <span>
                  {t.footer.phone}: <span dir="ltr">{displayPhone()}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-ink">
                <WhatsappLogoIcon weight="fill" className="size-5 text-whatsapp" />
                <span>
                  {t.footer.whatsapp}: <span dir="ltr">{displayWhatsApp()}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-ink">
                <FacebookLogoIcon weight="fill" className="size-5 text-accent" />
                {t.footer.facebook}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold text-ink">{t.footer.linksTitle}</h2>
          <ul className="mt-4 grid gap-3 text-ink-soft">
            <li>
              <Link href={`${home}/register`} className="hover:text-ink">
                {t.nav.register}
              </Link>
            </li>
            {/* Pages not built yet: link home until they exist. */}
            {t.footer.links.map((label) => (
              <li key={label}>
                <Link href={home} className="hover:text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-ink-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND}. {t.footer.rights}
          </p>
          <p>
            {t.footer.credit.before}
            <a href="https://shokhersoft.com" target="_blank" rel="noopener" lang="en" className="font-medium hover:text-ink">
              ShokherSoft
            </a>
            {t.footer.credit.after}
          </p>
        </div>
      </div>
    </footer>
  );
}
