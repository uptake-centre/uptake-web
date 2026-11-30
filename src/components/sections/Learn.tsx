import {
  BookOpenTextIcon,
  ChatsCircleIcon,
  MicrophoneStageIcon,
  PencilLineIcon,
  PuzzlePieceIcon,
  TextAaIcon,
} from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";

const ICONS = [BookOpenTextIcon, PencilLineIcon, TextAaIcon, PuzzlePieceIcon, MicrophoneStageIcon, ChatsCircleIcon];

// The six skills a child builds, each with a plain-language line for parents.
export default function Learn({ t }: { t: Dict }) {
  return (
    <section id="learn" className="section scroll-mt-20 border-t border-line bg-surface">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t.learn.eyebrow}</p>
          <h2 className="h2 mt-3">{t.learn.title}</h2>
          <p className="lead mt-5">{t.learn.sub}</p>
        </Reveal>
        <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {t.learn.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 3) * 0.06} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <Icon className="size-[22px]" />
                </span>
                <div>
                  <h3 lang="en" className="font-display text-lg leading-snug font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-14">
          <p lang="en" className="font-display text-xl leading-snug font-semibold text-accent-ink text-balance md:text-2xl">
            {t.learn.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
