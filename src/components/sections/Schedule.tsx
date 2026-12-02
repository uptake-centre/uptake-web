import { ArrowRightIcon, CalendarCheckIcon, CalendarDotsIcon, CalendarPlusIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { SCHEDULE_SLOTS } from "@/content/courses";
import { REGISTER_URL } from "@/lib/site";
import { tone } from "@/lib/tones";

const ICONS = [CalendarCheckIcon, CalendarDotsIcon, CalendarPlusIcon];

// Static for now: Friday, Saturday and one weekday per batch. Batch times will come from the portal in phase 2,
// so they are English only (src/content/courses.ts) on both languages.
export default function Schedule({ t }: { t: Dict }) {
  return (
    <section className="section bg-sunken">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="h2">{t.schedule.title}</h2>
          <p className="lead mt-5">{t.schedule.body}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {SCHEDULE_SLOTS.map((slot, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={slot.name} delay={i * 0.08} className={`overflow-hidden rounded-panel bg-surface ${tone(i)}`}>
                <div className="flex items-center gap-2.5 bg-tone-solid px-6 py-4 text-on-tone">
                  <span className="grid size-10 place-items-center rounded-full bg-on-tone text-tone-solid">
                    <Icon weight="fill" className="size-[22px]" />
                  </span>
                  <h3 className="font-display text-lg font-bold">{slot.name}</h3>
                </div>
                <dl className="grid gap-3 p-6">
                  {slot.times.map((row) => (
                    <div key={row.day} className="flex items-baseline justify-between gap-4">
                      <dt className="font-medium text-ink-soft">{row.day}</dt>
                      <dd className="font-semibold text-ink tabular-nums">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm text-ink-mute">{t.schedule.note}</p>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-primary self-start md:self-auto">
            {t.schedule.cta}
            <ArrowRightIcon className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
