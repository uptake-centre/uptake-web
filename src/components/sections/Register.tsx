import { ArrowSquareOutIcon, CheckCircleIcon, GiftIcon, NotePencilIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";

// Registration goes to the client's Google Form (opens in a new tab), with WhatsApp as the fallback.
export default function Register({ t }: { t: Dict }) {
  const r = t.register;
  return (
    <section id="register" className="section scroll-mt-20 border-t border-line bg-surface">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 className="h2 mt-3">{r.title}</h2>
          <p className="lead mt-5">{r.body}</p>
          <p className="mt-6 inline-flex items-start gap-2 rounded-field bg-accent-soft px-4 py-3 font-medium text-accent-ink">
            <GiftIcon weight="fill" className="mt-0.5 size-5 shrink-0" />
            {r.offer}
          </p>
          <ul className="mt-7 grid gap-3">
            {r.points.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <CheckCircleIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-accent" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="rounded-panel border border-line bg-page p-7 md:p-10">
          <NotePencilIcon weight="duotone" className="size-10 text-accent" />
          <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{r.cardTitle}</h3>
          <p className="mt-1 text-sm font-medium text-accent-ink">{r.cardSub}</p>
          <p className="mt-4 text-ink-soft">{r.cardBody}</p>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-primary mt-7 w-full">
            {r.cta}
            <ArrowSquareOutIcon className="size-5" />
          </a>
          <p className="my-4 text-center text-sm text-ink-mute">{r.or}</p>
          <a href={waLink(t.wa.general)} target="_blank" rel="noopener" className="btn btn-secondary w-full">
            <WhatsappLogoIcon weight="fill" className="size-5 text-whatsapp" />
            {r.whatsapp}
          </a>
          <p className="mt-6 text-sm text-ink-mute">{r.privacy}</p>
        </Reveal>
      </div>
    </section>
  );
}
