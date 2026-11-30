import { BooksIcon, ExamIcon, InfoIcon, MapPinIcon, MonitorPlayIcon, TrophyIcon, UsersThreeIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { PATHWAY_STEPS } from "@/content/courses";

const BENEFIT_ICONS = [ExamIcon, BooksIcon, TrophyIcon];

// CEFR ladder (offered steps highlighted), why Cambridge, and the two ways to attend.
export default function Pathway({ t }: { t: Dict }) {
  const p = t.pathway;
  return (
    <section id="pathway" className="section scroll-mt-20 bg-sunken">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="h2 mt-3">{p.title}</h2>
          <p className="lead mt-5">{p.body}</p>
        </Reveal>

        <Reveal className="mt-12">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" lang="en">
            {PATHWAY_STEPS.map((s, i) => (
              <li
                key={s.cefr}
                className={`flex min-h-20 flex-col justify-end rounded-field px-4 py-4 lg:min-h-[var(--step-h)] ${
                  s.offered ? "bg-accent text-on-accent" : "border border-dashed border-line bg-surface text-ink-mute"
                }`}
                style={{ "--step-h": `${4.5 + i * 0.6}rem` } as React.CSSProperties}
              >
                <span className="font-display text-xl font-semibold">{s.cefr}</span>
                {s.level ? <span className="text-xs opacity-85">{s.level}</span> : null}
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-sm bg-accent" />
              {p.offeredLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-sm border border-dashed border-ink-mute" />
              {p.futureLabel}
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold text-ink">{p.offeredTitle}</h3>
            <p className="mt-4 text-ink-soft">{p.offeredBody}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-xl font-semibold text-ink">{p.sameTitle}</h3>
            <ul className="mt-5 grid gap-5">
              {p.benefits.map((b, i) => {
                const Icon = BENEFIT_ICONS[i];
                return (
                  <li key={b.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-accent-ink">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{b.title}</p>
                      <p className="mt-0.5 text-ink-soft">{b.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex gap-2 text-sm text-ink-mute">
              <InfoIcon className="mt-0.5 size-4 shrink-0" />
              {p.examNote}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-panel bg-surface p-7 md:p-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-ink">
              <UsersThreeIcon weight="fill" className="size-4" />
              {t.modes.campus.badge}
            </p>
            <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-ink">{t.modes.campus.title}</h3>
            <p className="mt-3 text-ink-soft">{t.modes.campus.text}</p>
            <p lang="en" className="mt-5 flex gap-2 font-medium text-ink">
              <MapPinIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-accent" />
              {t.modes.campus.address}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-panel bg-surface p-7 md:p-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-sunken px-3 py-1 text-sm font-semibold text-ink-soft">
              <MonitorPlayIcon weight="fill" className="size-4" />
              {t.modes.online.badge}
            </p>
            <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-ink">{t.modes.online.title}</h3>
            <p className="mt-3 text-ink-soft">{t.modes.online.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
