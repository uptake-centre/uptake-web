import { CalendarCheckIcon, ExamIcon, NotePencilIcon, PhoneCallIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL } from "@/lib/site";
import { tone } from "@/lib/tones";

const ICONS = [PhoneCallIcon, ExamIcon, CalendarCheckIcon];

// "How to start": three steps joined by dotted arrows, then the registration
// card (opens the client's Google Form in a new tab).
export default function ParentResources({ t }: { t: Dict }) {
  return (
    <section id="register" className="section container-page scroll-mt-20">
      <Reveal>
        <h2 className="h2 mx-auto max-w-2xl text-center">{t.articles.title}</h2>
      </Reveal>

      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
        {t.articles.items.map((a, i) => {
          const Icon = ICONS[i];
          const cut = a.indexOf(":");
          const title = cut > 0 ? a.slice(0, cut) : a;
          const body = cut > 0 ? a.slice(cut + 1).trim() : "";
          return (
            <Reveal as="li" key={a} delay={i * 0.08} className={`relative flex flex-col items-center text-center ${tone(i)}`}>
              {/* Dotted connector to the next step (desktop only). */}
              {i < t.articles.items.length - 1 ? (
                <svg
                  aria-hidden
                  viewBox="0 0 120 30"
                  className="absolute top-6 left-[calc(50%+3.5rem)] hidden h-8 w-[calc(100%-7rem)] text-ink-mute/60 md:block"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 20 Q60 -6 112 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeDasharray="1 7"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path d="M104 9l9 7-10 4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
              ) : null}
              <span className="relative grid size-20 place-items-center rounded-[24px] bg-tone-soft">
                <Icon weight="duotone" className="size-10 text-tone-ink" />
                <span className="absolute -top-2 -right-2 grid size-8 place-items-center rounded-full bg-tone-solid font-display text-sm font-extrabold text-on-tone">
                  {i + 1}
                </span>
              </span>
              <p className="mt-5 font-display text-lg font-bold text-ink">{title}</p>
              {body ? <p className="mt-1.5 max-w-xs text-ink-soft">{body}</p> : null}
            </Reveal>
          );
        })}
      </ol>

      <Reveal className="mt-14 flex flex-col items-start gap-6 rounded-panel bg-accent p-7 text-on-accent md:flex-row md:items-center md:p-9">
        <NotePencilIcon weight="duotone" className="size-12 shrink-0" />
        <div className="flex-1">
          <h3 className="font-display text-2xl leading-snug font-bold">{t.freebie.title}</h3>
          <p className="mt-2">{t.freebie.body}</p>
        </div>
        <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn shrink-0 bg-on-accent text-white hover:bg-[#071a33]">
          {t.freebie.cta}
        </a>
      </Reveal>
    </section>
  );
}
