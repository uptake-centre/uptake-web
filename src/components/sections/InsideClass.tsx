import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

function Flow({ steps, tone }: { steps: string[]; tone: "accent" | "plain" }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span
            className={
              tone === "accent"
                ? "rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
                : "rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink"
            }
          >
            {s}
          </span>
          {i < steps.length - 1 ? <ArrowRightIcon aria-hidden className="size-4 text-ink-mute" /> : null}
        </li>
      ))}
    </ol>
  );
}

// What actually happens in a lesson, and how the materials are chosen.
export default function InsideClass({ t }: { t: Dict }) {
  return (
    <section className="section bg-sunken">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="h2">{t.demo.title}</h2>
          <div className="mt-8">
            <Flow steps={t.demo.steps} tone="plain" />
          </div>
          <p className="mt-6 font-semibold text-accent-ink">{t.demo.note}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="h2">{t.resources.title}</h2>
          <p className="lead mt-5">{t.resources.body}</p>
          <p className="mt-4 text-ink-soft">{t.resources.body2}</p>
          <div className="mt-8">
            <Flow steps={t.resources.loop} tone="accent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
