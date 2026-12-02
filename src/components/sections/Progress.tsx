import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

// The journey as a winding track with numbered stops: parents see when they
// get proof. Desktop: a dashed wave across the page, stops on its crests and
// dips, labels underneath. Mobile: a dashed line down the side.
export default function Progress({ t }: { t: Dict }) {
  const steps = t.progress.steps;
  const n = steps.length;
  // Wave through the stop centres, alternating high (20) and low (60).
  const x = (i: number) => ((i + 0.5) / n) * 1000;
  const y = (i: number) => (i % 2 ? 60 : 20);
  let d = `M0 ${y(0)} L${x(0)} ${y(0)}`;
  for (let i = 1; i < n; i++) {
    const mid = (x(i - 1) + x(i)) / 2;
    d += ` C${mid} ${y(i - 1)} ${mid} ${y(i)} ${x(i)} ${y(i)}`;
  }
  d += ` L1000 ${y(n - 1)}`;

  return (
    <section className="section bg-accent-soft">
      <div className="container-page">
        <Reveal>
          <h2 className="h2 max-w-3xl">{t.progress.title}</h2>
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          {/* Mobile track */}
          <span
            aria-hidden
            className="absolute top-6 bottom-6 left-[23px] border-l-[3px] border-dashed border-accent-ink/40 lg:hidden"
          />
          {/* Desktop track */}
          <svg
            aria-hidden
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 hidden h-20 w-full text-accent-ink/45 lg:block"
          >
            <path
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="2 9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="relative grid gap-4 lg:grid-cols-7 lg:gap-3">
            {steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 0.05}
                className={`relative flex items-start gap-4 lg:flex-col lg:items-stretch lg:pt-24 lg:text-center ${tone(i)}`}
              >
                <span
                  className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full border-4 border-accent-soft bg-tone-solid font-display text-lg font-extrabold text-on-tone shadow-[0_4px_0_color-mix(in_oklab,var(--tone-solid)_62%,black)] lg:absolute lg:left-1/2 lg:-translate-x-1/2 ${
                    i % 2 ? "lg:top-[36px]" : "lg:-top-1"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="block flex-1 rounded-panel bg-surface p-4 lg:p-3.5">
                  <span className="block font-display font-bold leading-snug text-ink">{s.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{s.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
