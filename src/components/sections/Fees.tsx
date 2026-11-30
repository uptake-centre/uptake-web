import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

// Static fee values for now; will be managed from the portal later.
export default function Fees({ t }: { t: Dict }) {
  const f = t.fees;
  return (
    <section id="fees" className="section container-page scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">{f.eyebrow}</p>
          <h2 className="h2 mt-3">{f.title}</h2>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-line bg-line">
            {f.items.map((item, i) => (
              <div key={item.label} className="bg-surface p-5 md:p-7">
                <dt className="text-sm text-ink-mute">{item.label}</dt>
                <dd
                  className={`mt-2 font-display font-semibold tabular-nums ${
                    i < 2 ? "text-3xl text-ink md:text-4xl" : "text-2xl text-accent-ink md:text-3xl"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-ink-soft">{f.payment}</p>
          <a href="#register" className="btn btn-primary mt-8">
            {f.cta}
            <ArrowRightIcon className="size-5" />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="self-center rounded-panel bg-sunken p-7 md:p-9">
          <h3 className="font-display text-2xl font-semibold text-ink">{f.stepsTitle}</h3>
          <p className="mt-2 text-ink-soft">{f.stepsSub}</p>
          <ol className="mt-7 grid gap-6">
            {f.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="grid size-10 place-items-center rounded-full bg-accent font-display font-semibold text-on-accent">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink">{s.title}</p>
                  <p className="mt-0.5 text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
