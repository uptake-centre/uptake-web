import Link from "next/link";
import { ArrowRightIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict, Lang } from "@/content";
import { waLink } from "@/lib/site";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const num = (n: number, lang: Lang) => (lang === "bn" ? String(n).replace(/\d/g, (d) => BN_DIGITS[+d]) : String(n));

// Course facts as a quick-scan grid, then the 6 levels as a growing ladder so
// parents see there is a clear path from first words to fluency.
export default function Levels({ t, lang }: { t: Dict; lang: Lang }) {
  const total = t.levels.items.length;
  return (
    <section className="section container-page">
      <Reveal>
        <h2 className="h2">{t.course.title}</h2>
      </Reveal>
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-line bg-line md:grid-cols-4">
        {t.course.facts.map((f) => (
          <div key={f.label} className="bg-surface p-5 md:p-6">
            <dt className="text-sm text-ink-mute">{f.label}</dt>
            <dd className="mt-1.5 font-display text-lg leading-snug font-semibold text-ink md:text-xl">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <h2 className="h2">{t.levels.title}</h2>
          <p className="lead mt-5">{t.levels.body}</p>
          <div className="mt-8 rounded-panel bg-accent-soft p-6">
            <p className="font-medium text-ink">{t.levels.helpTitle}</p>
            <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn btn-primary mt-5">
              <WhatsappLogoIcon weight="fill" className="size-5" />
              {t.levels.helpCta}
            </a>
          </div>
        </Reveal>

        <ol className="grid gap-3">
          {t.levels.items.map((name, i) => {
            const width = 46 + (54 * i) / (total - 1);
            return (
              <Reveal as="li" key={name} delay={i * 0.06}>
                <Link
                  href={`/${lang}/register`}
                  aria-label={`${t.levels.levelWord} ${num(i + 1, lang)} ${name}: ${t.levels.register}`}
                  className="group flex items-center justify-between gap-4 rounded-panel border border-line bg-surface px-5 py-4 transition-colors hover:border-accent"
                  style={{ width: `${width}%`, minWidth: "min(100%, 260px)" }}
                >
                  <span>
                    <span className="block text-xs font-semibold text-accent-ink">
                      {t.levels.levelWord} {num(i + 1, lang)}
                    </span>
                    <span className="block font-display text-lg font-semibold text-ink">{name}</span>
                    <span className="block text-xs text-ink-mute">{t.levels.meta}</span>
                  </span>
                  <ArrowRightIcon className="size-5 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                </Link>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
