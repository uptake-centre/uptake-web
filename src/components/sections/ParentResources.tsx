import Link from "next/link";
import { ArrowUpRightIcon, FilePdfIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict, Lang } from "@/content";
import { waLink } from "@/lib/site";

export default function ParentResources({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section className="section container-page grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      {/* Free PDF: behaviour to be decided with the client. For now it asks on WhatsApp, as in the draft. */}
      <Reveal className="flex flex-col rounded-panel bg-accent p-7 text-on-accent md:p-9">
        <FilePdfIcon weight="duotone" className="size-10" />
        <h2 className="mt-4 font-display text-2xl leading-snug font-semibold">{t.freebie.title}</h2>
        <p className="mt-2 opacity-90">{t.freebie.body}</p>
        <a
          href={waLink(t.wa.pdf)}
          target="_blank"
          rel="noopener"
          className="btn mt-8 self-start bg-on-accent text-accent-ink hover:opacity-90"
        >
          {t.freebie.cta}
        </a>
      </Reveal>

      <Reveal delay={0.1} className="rounded-panel border border-line bg-surface p-7 md:p-9">
        <h2 className="font-display text-xl font-semibold text-ink">{t.articles.title}</h2>
        {/* Articles are not written yet: links go home until the pages exist. */}
        <ul className="mt-4 divide-y divide-line">
          {t.articles.items.map((a) => (
            <li key={a}>
              <Link href={`/${lang}`} className="group flex items-center justify-between gap-4 py-4 text-ink hover:text-accent-ink">
                <span className="font-medium">{a}</span>
                <ArrowUpRightIcon className="size-5 shrink-0 text-ink-mute group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
