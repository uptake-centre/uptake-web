import Link from "next/link";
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
import type { Dict, Lang } from "@/content";

const ICONS = [
  ChatsCircleIcon,
  CalendarCheckIcon,
  BooksIcon,
  StairsIcon,
  LifebuoyIcon,
  ClipboardTextIcon,
  ExamIcon,
  VideoCameraIcon,
  PencilLineIcon,
  MicrophoneStageIcon,
];

export default function Method({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="programs" className="section border-t border-line bg-surface">
      <div className="container-page">
        <Reveal>
          <h2 className="h2 max-w-2xl">{t.method.title}</h2>
        </Reveal>
        <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {t.method.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.06} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <Icon className="size-[22px]" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-14">
          <Link href={`/${lang}/register`} className="btn btn-primary">
            {t.method.cta}
            <ArrowRightIcon className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
