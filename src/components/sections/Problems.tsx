import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

// Empathy first: name the parent's worry in their words, then the answer.
export default function Problems({ t }: { t: Dict }) {
  return (
    <section className="section container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div>
        <Reveal>
          <h2 className="h2">{t.problems.title}</h2>
        </Reveal>
        <ol className="mt-10 grid gap-8">
          {t.problems.items.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.08} className="grid grid-cols-[auto_1fr] gap-5">
              <span className="font-display text-3xl font-semibold leading-none text-accent/45">{i + 1}</span>
              <p className="text-lg leading-relaxed text-ink">&ldquo;{item}&rdquo;</p>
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
