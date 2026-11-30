import Link from "next/link";
import { FacebookLogoIcon, MapPinIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import BrandMark from "@/components/ui/BrandMark";
import type { Dict, Lang } from "@/content";
import { BRAND, displayPhone, displayWhatsApp, FACEBOOK_URL, telLink, waLink } from "@/lib/site";

export default function Footer({ t, lang }: { t: Dict; lang: Lang }) {
  const home = `/${lang}`;
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
        <div className="max-w-sm">
          <BrandMark />
          <p className="mt-4 text-ink-soft">{t.footer.tagline}</p>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold text-ink">{t.footer.contactTitle}</h2>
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
              <a href={waLink(t.wa.general)} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-ink">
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
          <h2 className="font-display text-base font-semibold text-ink">{t.footer.campusTitle}</h2>
          <p lang="en" className="mt-4 flex gap-2.5 text-ink-soft">
            <MapPinIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-accent" />
            <span>
              <span className="whitespace-nowrap">House 13, Main Road,</span> <span className="whitespace-nowrap">Block G,</span>
              <br />
              Aftabnagar, Dhaka
            </span>
          </p>
        </div>

        {/* On lg this last column is right-aligned to the container edge, and
            the credit in the bottom bar ends at the same edge. */}
        <div className="lg:text-right">
          <h2 className="font-display text-base font-semibold text-ink">{t.footer.linksTitle}</h2>
          <ul className="mt-4 grid gap-3 text-ink-soft">
            {t.nav.links.map((l) => (
              <li key={l.id}>
                <Link href={`${home}#${l.id}`} className="hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        {/* Below md the floating WhatsApp button (and the dev-only Next.js
            indicator) sit over the page's bottom corners, so leave room under
            the last line for them instead of letting them cover it. */}
        <div className="container-page flex flex-col items-start gap-2 pt-6 pb-24 text-left text-sm text-ink-mute md:flex-row md:items-center md:justify-between md:gap-12 md:pb-6">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-accent-strong dark:text-accent">{BRAND}</span>. {t.footer.rights}
          </p>
          <p className="md:text-right">
            {t.footer.credit.before}
            <a
              href="https://shokhersoft.com"
              target="_blank"
              rel="noopener"
              lang="en"
              className="font-semibold text-accent-strong underline-offset-2 hover:text-accent-ink hover:underline dark:text-accent dark:hover:text-accent-strong"
            >
              ShokherSoft
            </a>
            {t.footer.credit.after}
          </p>
        </div>
      </div>
    </footer>
  );
}
