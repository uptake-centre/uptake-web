import Link from "next/link";
import { FacebookLogoIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import BrandMark from "@/components/ui/BrandMark";
import Doodles, { Wave } from "@/components/ui/Doodles";
import type { Dict, Lang } from "@/content";
import { BRAND, displayPhone, displayWhatsApp, FACEBOOK_URL, REGISTER_URL, telLink, waLink } from "@/lib/site";

export default function Footer({ t, lang }: { t: Dict; lang: Lang }) {
  const home = `/${lang}`;
  return (
    // Warm mango footer with a wavy top edge and a few doodles. Dark ink on
    // mango in both themes (about 9:1).
    <footer id="contact" className="relative mt-8 text-on-mango">
      <Wave className="-mb-px text-mango" />
      <div className="relative bg-mango">
      <Doodles set="footer" className="text-white/50" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <span className="inline-flex rounded-panel bg-surface px-4 py-3 shadow-[0_4px_0_rgb(0_0_0/0.15)]">
            <BrandMark />
          </span>
          <p className="mt-4 text-on-mango">{t.footer.tagline}</p>
          <p className="mt-6 text-sm text-on-mango">{t.footer.hours}</p>
        </div>

        <div>
          <h2 className="font-display text-base font-extrabold text-on-mango">{t.nav.links[4].label}</h2>
          <ul className="mt-4 grid gap-3 text-on-mango">
            <li>
              <a href={telLink()} className="inline-flex items-center gap-2.5 hover:underline underline-offset-2">
                <span className="grid size-8 place-items-center rounded-full bg-white/60"><PhoneIcon weight="fill" className="size-[18px] text-[#0a6a85]" /></span>
                <span>
                  {t.footer.phone}: <span dir="ltr">{displayPhone()}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:underline underline-offset-2">
                <span className="grid size-8 place-items-center rounded-full bg-white/60"><WhatsappLogoIcon weight="fill" className="size-[18px] text-[#128c4a]" /></span>
                <span>
                  {t.footer.whatsapp}: <span dir="ltr">{displayWhatsApp()}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:underline underline-offset-2">
                <span className="grid size-8 place-items-center rounded-full bg-white/60"><FacebookLogoIcon weight="fill" className="size-[18px] text-[#1b5fd1]" /></span>
                {t.footer.facebook}
              </a>
            </li>
          </ul>
        </div>

        {/* On md+ this last column is right-aligned to the container edge, and
            the credit in the bottom bar ends at the same edge. */}
        <div className="md:text-right">
          <h2 className="font-display text-base font-extrabold text-on-mango">{t.footer.linksTitle}</h2>
          <ul className="mt-4 grid gap-3 text-on-mango">
            <li>
              <a href={REGISTER_URL} target="_blank" rel="noopener" className="hover:underline underline-offset-2">
                {t.nav.register}
              </a>
            </li>
            {t.footer.links.map((l) => (
              <li key={l.id}>
                <Link href={`${home}#${l.id}`} className="hover:underline underline-offset-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-on-mango/20">
        {/* Below md the floating WhatsApp button (and the dev-only Next.js
            indicator) sit over the page's bottom corners, so leave room under
            the last line for them instead of letting them cover it. */}
        <div className="container-page flex flex-col items-start gap-2 pt-6 pb-24 text-left text-sm text-on-mango md:flex-row md:items-center md:justify-between md:gap-12 md:pb-6">
          <p>
            © {new Date().getFullYear()} <span className="font-bold">{BRAND}</span>. {t.footer.rights}
          </p>
          <p className="md:text-right">
            {t.footer.credit.before}
            <a
              href="https://shokhersoft.com"
              target="_blank"
              rel="noopener"
              lang="en"
              className="font-extrabold underline underline-offset-2"
            >
              ShokherSoft
            </a>
            {t.footer.credit.after}
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
}
