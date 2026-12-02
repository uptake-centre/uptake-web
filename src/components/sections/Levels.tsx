import {
  BicycleIcon,
  PaperPlaneTiltIcon,
  PlantIcon,
  TextAaIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { COURSE, LEVEL_WORD, LEVELS } from "@/content/courses";
import { REGISTER_URL, waLink } from "@/lib/site";
import { COURSE_TONES } from "@/lib/tones";

// The four courses as a 2-column grid of cards, each with a picture, the
// course name and the ages highlighted (Faysal, 2026-12-02). Placed right after the hero (Faysal, 2026-12-02); on
// mobile the ladder comes first, above the heading and level-test box. Course
// data (level names and details) is English only on both languages.
// One picture per course: first letters, a sprout, a bike, a paper plane.
// Each course also has its own Fruit Basket colour (src/lib/tones.ts).
const ICONS = [TextAaIcon, PlantIcon, BicycleIcon, PaperPlaneTiltIcon];

export default function Levels({ t }: { t: Dict }) {
  return (
    <section id="courses" className="section container-page scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <h2 className="h2">{t.levels.title}</h2>
          <p className="lead mt-5">{COURSE.summary}</p>
          <div className="mt-8 rounded-panel bg-accent-soft p-6">
            <p className="font-medium text-ink">{t.levels.helpTitle}</p>
            <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn btn-primary mt-5">
              <WhatsappLogoIcon weight="fill" className="size-5" />
              {t.levels.helpCta}
            </a>
          </div>
        </Reveal>

        <ol className="order-first grid grid-cols-2 gap-3 sm:gap-4 lg:order-none">
          {LEVELS.map(({ name, ages, details }, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={name} delay={i * 0.06} className={`flex ${COURSE_TONES[i]}`}>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${LEVEL_WORD} ${i + 1} ${name}, ${ages}: ${t.levels.register}`}
                  className="group flex w-full flex-col rounded-panel border-2 border-tone/40 bg-surface p-2.5 shadow-[0_0_28px_-12px_var(--tone)] transition-[border-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-tone hover:shadow-[0_0_40px_-8px_var(--tone)] sm:p-3"
                >
                  <span
                    className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-field bg-tone-soft"
                  >
                    <span aria-hidden className="absolute -top-5 -left-5 size-16 rounded-full bg-tone/25 sm:size-20" />
                    <span
                      aria-hidden
                      className="absolute -right-1 -bottom-6 font-display text-[7rem] leading-none font-extrabold text-tone/30 sm:text-[9rem]"
                    >
                      {i + 1}
                    </span>
                    <span className="absolute top-2 left-2 rounded-full bg-surface/85 px-2.5 py-0.5 text-[11px] font-semibold text-tone-ink backdrop-blur sm:top-3 sm:left-3 sm:text-xs">
                      {LEVEL_WORD} {i + 1}
                    </span>
                    <Icon
                      weight="duotone"
                      className="relative size-14 text-tone-ink transition-transform duration-300 ease-out-soft group-hover:scale-110 sm:size-20"
                    />
                  </span>
                  <span className="flex flex-1 flex-col items-center px-1 pt-3 pb-2 text-center sm:pt-4">
                    <span className="font-display text-xl font-bold text-ink sm:text-2xl">{name}</span>
                    <span className="mt-2 rounded-full bg-tone-solid px-3 py-1 text-sm font-semibold text-on-tone">
                      {ages}
                    </span>
                    <span className="mt-3 text-xs leading-relaxed text-ink-mute">{details}</span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
