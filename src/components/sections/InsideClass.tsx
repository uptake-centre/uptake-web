import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

const PILL = {
  accent: "rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent",
  plain: "rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink",
};

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className={PILL.accent}>{s}</span>
          {i < steps.length - 1 ? <ArrowRightIcon aria-hidden className="size-4 text-ink-mute" /> : null}
        </li>
      ))}
    </ol>
  );
}

// How the materials are chosen.
export default function InsideClass({ t }: { t: Dict }) {
  return (
    <section className="section bg-sunken">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 className="h2">{t.resources.title}</h2>
          <p className="lead mt-5">{t.resources.body}</p>
          <p className="mt-6 font-semibold text-ink">{t.resources.strandsTitle}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.resources.strands.map((s) => (
              <li key={s} className={PILL.plain}>
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">{t.resources.strandsNote}</p>
          <div className="mt-8">
            <Flow steps={t.resources.loop} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
