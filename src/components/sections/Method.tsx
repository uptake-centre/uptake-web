import {
  ArrowRightIcon,
  BooksIcon,
  CalendarCheckIcon,
  ChatsCircleIcon,
  ClipboardTextIcon,
  ExamIcon,
  LifebuoyIcon,
  MicrophoneStageIcon,
  PencilLineIcon,
  StairsIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL } from "@/lib/site";
import { tone } from "@/lib/tones";

const ICONS = [
  ExamIcon,
  BooksIcon,
  StairsIcon,
  ClipboardTextIcon,
  LifebuoyIcon,
  CalendarCheckIcon,
  ChatsCircleIcon,
  VideoCameraIcon,
  PencilLineIcon,
  MicrophoneStageIcon,
];

export default function Method({ t }: { t: Dict }) {
  return (
    <section id="programs" className="section bg-surface">
      <div className="container-page">
        <Reveal>
          <h2 className="h2 max-w-2xl">{t.method.title}</h2>
          <p className="lead mt-5">{t.method.sub}</p>
        </Reveal>
        {/* Pastel cards, each tinted with its own fruit. */}
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {t.method.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={(i % 3) * 0.06}
                className={`flex flex-col rounded-panel border-2 border-tone/35 bg-tone-soft p-6 ${tone(i)}`}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tone-solid text-on-tone shadow-[0_4px_0_color-mix(in_oklab,var(--tone-solid)_62%,black)]">
                  <Icon weight="fill" className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.text}</p>
                {item.why ? (
                  <p className="mt-4 rounded-field bg-surface/70 p-3.5 text-[0.95rem] text-ink-soft">
                    <span className="font-bold text-tone-ink">{t.method.whyLabel}: </span>
                    {item.why}
                  </p>
                ) : null}
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-14">
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-primary">
            {t.method.cta}
            <ArrowRightIcon className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
