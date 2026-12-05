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

// The four courses as cards, each with a picture, the course name and the ages
// highlighted. Placed right after the hero. Layout (Faysal, 2026-12-02): the
// cards matter most, so they always come first, one row of 4 on desktop and a
// 2-column grid on mobile, with the heading and level-test box below them.
// A short bold "Courses" title sits above the cards (Faysal, 2026-12-05):
// left-aligned on desktop, centred on mobile. Course data (level names and
// details) is English only on both languages.
// One picture per course: first letters, a sprout, a bike, a paper plane.
// Each course also has its own Fruit Basket colour (src/lib/tones.ts).
const ICONS = [TextAaIcon, PlantIcon, BicycleIcon, PaperPlaneTiltIcon];

export default function Levels({ t }: { t: Dict }) {
  return (
    <section id="courses" className="section container-page scroll-mt-20 max-md:pt-4 max-md:pb-12">
      <Reveal>
        <h2 className="mb-6 text-center font-display text-3xl font-extrabold tracking-tight text-ink md:mb-8 md:text-left md:text-4xl">
          {t.levels.heading}
        </h2>
      </Reveal>
      <div className="flex flex-col gap-10 lg:gap-12">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <h3 className="h2">{t.levels.title}</h3>
            <p className="lead mt-5">{COURSE.summary}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="tone-mango rounded-panel bg-tone-solid p-6 text-on-tone">
              <p className="font-semibold">{t.levels.helpTitle}</p>
              <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn mt-5 bg-on-accent text-white hover:bg-[#071a33]">
                <WhatsappLogoIcon weight="fill" className="size-5" />
                {t.levels.helpCta}
              </a>
            </div>
          </Reveal>
        </div>

        <ol className="order-first grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
          {LEVELS.map(({ name, ages, details }, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={name} delay={i * 0.06} className={`flex ${COURSE_TONES[i]}`}>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${LEVEL_WORD} ${i + 1} ${name}, ${ages}: ${t.levels.register}`}
                  className="group flex w-full flex-col rounded-panel bg-tone-solid p-2.5 text-on-tone shadow-[0_6px_0_color-mix(in_oklab,var(--tone-solid)_62%,black)] transition-transform duration-300 ease-out-soft hover:-translate-y-1 sm:p-3"
                >
                  <span
                    className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-field bg-white/25"
                  >
                    <span aria-hidden className="absolute -top-5 -left-5 size-16 rounded-full bg-white/30 sm:size-20" />
                    <span
                      aria-hidden
                      className="absolute -right-1 -bottom-6 font-display text-[7rem] leading-none font-extrabold text-on-tone/15 sm:text-[9rem]"
                    >
                      {i + 1}
                    </span>
                    <span className="absolute top-2 left-2 rounded-full bg-on-tone px-2.5 py-0.5 text-[11px] font-bold text-tone-solid sm:top-3 sm:left-3 sm:text-xs">
                      {LEVEL_WORD} {i + 1}
                    </span>
                    <Icon
                      weight="fill"
                      className="relative size-14 text-on-tone transition-transform duration-300 ease-out-soft group-hover:scale-110 sm:size-20"
                    />
                  </span>
                  <span className="flex flex-1 flex-col items-center px-1 pt-3 pb-2 text-center sm:pt-4">
                    <span className="font-display text-xl font-extrabold sm:text-2xl">{name}</span>
                    <span className="mt-2 rounded-full bg-on-tone px-3 py-1 text-sm font-bold text-tone-solid">
                      {ages}
                    </span>
                    <span className="mt-3 text-xs leading-relaxed font-medium">{details}</span>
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
