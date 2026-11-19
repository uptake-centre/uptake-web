import Link from "next/link";
import { CheckIcon, GiftIcon, InfoIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict, Lang } from "@/content";
import { waLink } from "@/lib/site";

// Static fee values for now; will be managed from the portal later.
export default function Fees({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="fees" className="section container-page">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-stretch">
        <Reveal className="flex flex-col justify-center">
          <p className="inline-flex items-center gap-2 self-start rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent-ink">
            <GiftIcon weight="fill" className="size-4" />
            {t.fees.badge}
          </p>
          <h2 className="h2 mt-5">{t.fees.title}</h2>
          <p className="lead mt-4">{t.fees.sub}</p>
          <p className="mt-8 text-ink-soft">{t.fees.tagline}</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-panel border border-line bg-surface p-7 md:p-10">
          <p className="text-sm font-medium text-ink-mute">{t.fees.priceLabel}</p>
          <p className="mt-3 flex items-baseline gap-1">
            <span className="font-display text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
              {t.fees.monthly}
            </span>
            <span className="text-lg text-ink-mute">{t.fees.perMonth}</span>
          </p>
          <p className="mt-1 text-sm text-ink-mute">{t.fees.scope}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-field bg-accent-soft px-4 py-3">
            <span className="font-semibold text-ink">{t.fees.upfront}</span>
            <span className="text-sm font-semibold text-accent-ink">{t.fees.upfrontNote}</span>
          </div>

          <ul className="mt-6 grid gap-2.5">
            {t.fees.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-ink">
                <CheckIcon weight="bold" className="mt-1 size-4 shrink-0 text-accent" />
                {p}
              </li>
            ))}
            <li className="flex gap-2.5 text-ink-mute">
              <InfoIcon className="mt-1 size-4 shrink-0" />
              {t.fees.examNote}
            </li>
          </ul>
          <p className="mt-5 text-sm text-ink-soft">{t.fees.payment}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${lang}/register`} className="btn btn-primary">
              {t.fees.ctaPrimary}
            </Link>
            <a href={waLink(t.wa.fees)} target="_blank" rel="noopener" className="btn btn-secondary">
              <WhatsappLogoIcon className="size-5" />
              {t.fees.ctaSecondary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
