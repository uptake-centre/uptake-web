import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { COURSE } from "@/content/courses";

// Course facts as a quick-scan grid. Facts are English only on both languages.
export default function CourseFacts({ t }: { t: Dict }) {
  return (
    <section className="section container-page">
      <Reveal>
        <h2 className="h2">{t.course.title}</h2>
      </Reveal>
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-line bg-line md:grid-cols-4">
        {COURSE.facts.map((f) => (
          <div key={f.label} className="bg-surface p-5 md:p-6">
            <dt className="text-sm text-ink-mute">{f.label}</dt>
            <dd className="mt-1.5 font-display text-lg leading-snug font-semibold text-ink md:text-xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
