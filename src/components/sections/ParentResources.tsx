import { NotePencilIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL } from "@/lib/site";
import { tone } from "@/lib/tones";

export default function ParentResources({ t }: { t: Dict }) {
  return (
    <section id="register" className="section container-page grid scroll-mt-20 gap-6 lg:grid-cols-[1fr_1.2fr]">
      {/* Registration: opens the client's Google Form in a new tab. */}
      <Reveal className="flex flex-col rounded-panel bg-accent p-7 text-on-accent md:p-9">
        <NotePencilIcon weight="duotone" className="size-10" />
        <h2 className="mt-4 font-display text-2xl leading-snug font-semibold">{t.freebie.title}</h2>
        <p className="mt-2 opacity-90">{t.freebie.body}</p>
        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener"
          className="btn mt-8 self-start bg-white text-[#04161c] hover:bg-white/85"
        >
          {t.freebie.cta}
        </a>
      </Reveal>

      <Reveal delay={0.1} className="rounded-panel border border-line bg-surface p-7 md:p-9">
        <h2 className="font-display text-xl font-semibold text-ink">{t.articles.title}</h2>
        <ol className="mt-4 divide-y divide-line">
          {t.articles.items.map((a, i) => (
            <li key={a} className="flex items-start gap-4 py-4 text-ink">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full bg-tone-soft font-display text-sm font-semibold text-tone-ink ${tone(i)}`}>
                {i + 1}
              </span>
              <span className="pt-1 font-medium">{a}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
