import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent">{s}</span>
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
          <p className="mt-4 text-ink-soft">{t.resources.body2}</p>
          <div className="mt-8">
            <Flow steps={t.resources.loop} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
