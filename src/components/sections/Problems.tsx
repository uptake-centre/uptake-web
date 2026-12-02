import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

// The six skills a child builds, then the promise behind them.
export default function Problems({ t }: { t: Dict }) {
  return (
    <section className="section container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div>
        <Reveal>
          <h2 className="h2">{t.problems.title}</h2>
        </Reveal>
        <ol className="mt-10 grid gap-8">
          {t.problems.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.08} className={`grid grid-cols-[auto_1fr] gap-5 ${tone(i)}`}>
              <span className="grid size-11 place-items-center rounded-full bg-tone-soft font-display text-xl font-bold text-tone-ink">
                {i + 1}
              </span>
              <div>
                <p lang="en" className="font-display text-lg font-semibold leading-snug text-ink">
                  {item.title}
                </p>
                <p className="mt-1 leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal delay={0.15} className="self-end rounded-panel bg-accent-soft p-7 md:p-10">
        <p className="font-display text-2xl leading-snug font-semibold text-accent-ink md:text-[1.7rem]">
          {t.problems.answerTitle}
        </p>
        <p className="mt-4 text-ink-soft">{t.problems.answer}</p>
        <ul className="mt-7 grid gap-3">
          {t.problems.points.map((p) => (
            <li key={p} className="flex gap-3 text-ink">
              <CheckCircleIcon weight="fill" className="mt-1 size-5 shrink-0 text-accent" />
              {p}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
