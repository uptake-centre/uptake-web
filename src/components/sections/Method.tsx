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
    <section id="programs" className="section border-t border-line bg-surface">
      <div className="container-page">
        <Reveal>
          <h2 className="h2 max-w-2xl">{t.method.title}</h2>
          <p className="lead mt-5">{t.method.sub}</p>
        </Reveal>
        <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {t.method.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.06} className={`flex gap-4 ${tone(i)}`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tone-soft text-tone-ink">
                  <Icon weight="duotone" className="size-[22px]" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-ink-soft">{item.text}</p>
                  {item.why ? (
                    <p className="mt-2.5 border-l-2 border-tone/60 pl-3 text-[0.95rem] text-ink-mute">
                      <span className="font-semibold text-tone-ink">{t.method.whyLabel}: </span>
                      {item.why}
                    </p>
                  ) : null}
                </div>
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
