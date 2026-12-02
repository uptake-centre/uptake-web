import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { COURSE } from "@/content/courses";
import { tone } from "@/lib/tones";

// Course facts as a quick-scan grid. Facts are English only on both languages.
export default function CourseFacts({ t }: { t: Dict }) {
  return (
    <section className="section container-page">
      <Reveal>
        <h2 className="h2">{t.course.title}</h2>
      </Reveal>
      <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {COURSE.facts.map((f, i) => (
          <div key={f.label} className={`rounded-panel bg-tone-solid p-5 text-on-tone md:p-6 ${tone(i)}`}>
            <dt className="text-sm font-medium">{f.label}</dt>
            <dd className="mt-1.5 font-display text-lg leading-snug font-extrabold md:text-xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
