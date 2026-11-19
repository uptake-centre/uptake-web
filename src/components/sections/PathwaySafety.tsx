import { CaretRightIcon, ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

export default function PathwaySafety({ t }: { t: Dict }) {
  return (
    <section className="section border-t border-line bg-surface">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="h2">{t.pathway.title}</h2>
          <p className="lead mt-5">{t.pathway.body}</p>
          <ol className="mt-8 flex flex-wrap items-center gap-2">
            {t.pathway.exams.map((e, i) => (
              <li key={e} className="flex items-center gap-2">
                <span className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-ink">{e}</span>
                {i < t.pathway.exams.length - 1 ? <CaretRightIcon aria-hidden className="size-4 text-ink-mute" /> : null}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="rounded-panel bg-accent-soft p-7 md:p-9">
          <ShieldCheckIcon weight="duotone" className="size-10 text-accent" />
          <h2 className="mt-4 font-display text-2xl leading-snug font-semibold text-ink">{t.safety.title}</h2>
          <ul className="mt-6 grid gap-4">
            {t.safety.items.map((item) => (
              <li key={item} className="flex gap-3 text-ink-soft">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
