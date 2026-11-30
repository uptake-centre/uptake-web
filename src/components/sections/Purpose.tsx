import { CertificateIcon, ChalkboardTeacherIcon, ChartLineUpIcon, GraduationCapIcon, SmileyIcon, SquaresFourIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

const ICONS = [CertificateIcon, ChalkboardTeacherIcon, SquaresFourIcon, ChartLineUpIcon, SmileyIcon, GraduationCapIcon];

// Each promise to parents, followed by why it matters.
export default function Purpose({ t }: { t: Dict }) {
  const p = t.purpose;
  return (
    <section id="purpose" className="section container-page scroll-mt-20">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">{p.eyebrow}</p>
        <h2 className="h2 mt-3">{p.title}</h2>
        <p className="lead mt-5">{p.sub}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {p.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={item.title} delay={(i % 3) * 0.06} className="flex flex-col rounded-panel border border-line bg-surface p-6 md:p-7">
              <Icon weight="duotone" className="size-9 text-accent" />
              <h3 className="mt-4 font-display text-xl leading-snug font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.text}</p>
              <div className="mt-auto pt-5">
                <div className="rounded-field bg-accent-soft px-4 py-3">
                  <p className="text-sm font-semibold text-accent-ink">{p.whyLabel}</p>
                  <p className="mt-1 text-[0.95rem] text-ink">{item.why}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl text-center">
        <p className="font-display text-xl leading-relaxed font-semibold text-ink text-balance md:text-2xl">{p.closing}</p>
      </Reveal>
    </section>
  );
}
