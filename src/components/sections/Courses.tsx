import { CertificateIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import { COURSES, COURSES_INTRO as C } from "@/content/courses";

// The four Cambridge-aligned courses. Course data is English only on both
// languages (src/content/courses.ts), so this section takes no dictionary.
export default function Courses() {
  return (
    <section id="courses" className="section container-page scroll-mt-20" lang="en">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">{C.eyebrow}</p>
        <h2 className="h2 mt-3">{C.title}</h2>
        <p className="lead mt-5">{C.body}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {COURSES.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 0.08} className="flex flex-col rounded-panel border border-line bg-surface p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-ink">{c.name}</h3>
            <p className="mt-1 text-ink-soft">{c.tagline}</p>

            <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-field border border-line bg-line">
              {[
                [C.facts.age, c.age],
                [C.facts.duration, c.duration],
                [C.facts.levels, String(c.levels)],
              ].map(([label, value]) => (
                <div key={label} className="bg-sunken px-3 py-3">
                  <dt className="text-xs text-ink-mute">{label}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex flex-wrap gap-2">
              {c.syllabus.map((s) => (
                <li key={s} className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-ink">
                  {s}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-semibold text-ink">{C.facts.skills}</p>
            <p className="mt-1 text-ink-soft">{c.skills.join(" · ")}</p>

            {c.exam ? (
              <p className="mt-5 flex gap-2 text-sm font-medium text-accent-ink">
                <CertificateIcon weight="fill" className="mt-0.5 size-4 shrink-0" />
                {c.exam}
              </p>
            ) : null}

            <div className="mt-auto pt-6">
              <div className="rounded-field border-l-2 border-accent bg-sunken px-4 py-3">
                <p className="text-xs font-semibold text-ink-mute">{C.facts.outcome}</p>
                <p className="mt-1 text-ink">{c.outcome}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 flex gap-3 rounded-panel bg-accent-soft p-6">
        <InfoIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-accent" />
        <p className="text-ink">
          <span className="font-semibold">{C.placementTitle}</span> {C.placement}
        </p>
      </Reveal>
    </section>
  );
}
