import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

// The 4-month journey as a timeline: parents see when they get proof.
export default function Progress({ t }: { t: Dict }) {
  const steps = t.progress.steps;
  return (
    <section className="section border-y border-line bg-surface">
      <div className="container-page">
        <Reveal>
          <h2 className="h2 max-w-3xl">{t.progress.title}</h2>
        </Reveal>

        {/* Desktop: horizontal line with stops. Mobile: vertical line. */}
        <ol className="relative mt-14 grid gap-8 lg:grid-cols-7 lg:gap-4">
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto bg-accent/35" />
          {steps.map((s, i) => {
            const milestone = i === 0 || i === 2 || i === steps.length - 1;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.05} className="relative pl-9 lg:pt-9 lg:pl-0">
                <span
                  aria-hidden
                  className={`absolute top-1.5 left-0 size-[15px] rounded-full border-2 lg:top-0 ${
                    milestone ? "border-accent bg-accent" : "border-accent bg-surface"
                  }`}
                />
                <p className="font-display font-semibold leading-snug text-ink">{s.title}</p>
                <p className="mt-1 text-sm text-ink-mute">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
