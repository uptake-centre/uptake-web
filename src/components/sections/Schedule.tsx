import { CalendarDotsIcon, ClockIcon, MoonStarsIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

// Weekly rhythm: two weekend days plus one weekday chosen per batch.
export default function Schedule({ t }: { t: Dict }) {
  const s = t.schedule;
  return (
    <section className="section border-y border-line bg-surface">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="h2 mt-3">{s.title}</h2>
          <p className="lead mt-5">{s.body}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="rounded-panel bg-sunken p-6 md:p-8">
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
              <CalendarDotsIcon className="size-6 text-accent" />
              {s.weekTitle}
            </h3>
            <ol className="mt-6 grid gap-3 sm:grid-cols-3">
              {s.days.map((d) => (
                <li key={d.label} className="rounded-field bg-surface p-4">
                  <p lang="en" className="text-xs font-semibold tracking-wide text-accent-ink uppercase">
                    {d.label}
                  </p>
                  <p className="mt-1 font-display text-lg leading-snug font-semibold text-ink">{d.day}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-ink-soft">{s.dayNote}</p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col rounded-panel bg-accent-soft p-6 md:p-8">
            <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
              <ClockIcon className="size-6 text-accent" />
              {s.lengthTitle}
            </h3>
            <p className="mt-5 font-display text-4xl font-semibold text-accent-ink">{s.length}</p>
            <p className="mt-3 text-ink-soft">{s.lengthNote}</p>
          </Reveal>
        </div>

        <p className="mt-8 flex max-w-2xl gap-2.5 text-sm text-ink-mute">
          <MoonStarsIcon className="mt-0.5 size-5 shrink-0 text-accent" />
          {s.note}
        </p>
      </div>
    </section>
  );
}
