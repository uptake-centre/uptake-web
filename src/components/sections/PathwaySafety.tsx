import { CaretRightIcon, MapPinAreaIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

export default function PathwaySafety({ t }: { t: Dict }) {
  return (
    <section className="section border-t border-line bg-surface">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="h2">{t.pathway.title}</h2>
          <p className="lead mt-5">{t.pathway.body}</p>
          <ol className="mt-8 flex flex-wrap items-center gap-2">
            {t.pathway.exams.map((e, i) => (
              <li key={e} className={`flex items-center gap-2 ${tone(i)}`}>
                <span className="rounded-full bg-tone-solid px-3.5 py-1.5 text-sm font-bold text-on-tone">{e}</span>
                {i < t.pathway.exams.length - 1 ? <CaretRightIcon aria-hidden className="size-4 text-ink-mute" /> : null}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="tone-lime rounded-panel bg-tone-solid p-7 text-on-tone md:p-9">
          <MapPinAreaIcon weight="duotone" className="size-10" />
          <h2 className="mt-4 font-display text-2xl leading-snug font-bold">{t.safety.title}</h2>
          <ul className="mt-6 grid gap-4">
            {t.safety.items.map((item) => (
              <li key={item} className="flex gap-3 font-medium">
                <span aria-hidden className="mt-2.5 h-1 w-4 shrink-0 rounded-full bg-on-tone" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
