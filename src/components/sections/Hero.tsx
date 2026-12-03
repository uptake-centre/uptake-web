import Image from "next/image";
import { CertificateIcon, ChatsCircleIcon, GraduationCapIcon, PuzzlePieceIcon } from "@phosphor-icons/react/ssr";
import { BlurText } from "@/components/motion/blur-text";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

const POINT_ICONS = [CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon];
// Each line steps further right with a small tilt, so the headline reads
// playful rather than strictly aligned (Faysal, 2026-12-03).
const LINE_STYLES = [
  "text-[#0b2545] dark:text-ink",
  "ml-[0.7em] -rotate-[1.5deg] text-[#1a9dba] dark:text-[#4cc8e6]",
  "ml-[1.6em] rotate-[1deg] text-[#e2486a] dark:text-[#ff8fa3]",
];

// Hero (Faysal, 2026-12-03, from a kids' school reference): copy on the left
// (headline, then the three key points as tiles; the free class and
// register buttons live in the header, Faysal 2026-12-03), and on the right a photo of a boy inside a rounded cyan card,
// with a deep navy offset shape behind it and a mango dot grid.
export default function Hero({ t }: { t: Dict }) {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative grid max-w-[1360px] grid-cols-1 items-center gap-10 pt-8 pb-10 md:pt-14 md:pb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12 lg:pt-16 lg:pb-20">
        <div className="relative min-w-0">
          {/* Headline in three coloured lines (Faysal, 2026-12-03, idea from a
              kids' centre hero): navy, teal, strawberry. All pass AA for large text. */}
          <h1 aria-label={t.hero.title} className="font-display text-[2.15rem] leading-[1.22] font-extrabold tracking-[-0.015em] min-[400px]:text-[2.5rem] sm:text-[3.4rem] lg:text-[4rem] lg:leading-[1.16] xl:text-[4.4rem]">
            {t.hero.titleLines.map((line, i) => (
              <BlurText
                key={line}
                as="span"
                trigger="mount"
                text={line}
                delay={i * 0.18}
                stagger={0.06}
                className={`block w-fit origin-left ${LINE_STYLES[i]}`}
              />
            ))}
          </h1>

          {/* Programme name and age range under the headline (client, 2026-12-03):
              one white card, a cap icon, the programme name and the ages after a divider. */}
          <div className="mt-6 inline-flex max-w-full items-center gap-3.5 rounded-panel border border-line bg-surface py-2.5 pr-5 pl-2.5 shadow-[0_6px_20px_rgb(11_37_69/0.08)] sm:mt-8 sm:gap-4 sm:py-3 sm:pr-6 sm:pl-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-[#0b2545] sm:size-12">
              <GraduationCapIcon weight="fill" className="size-6 sm:size-7" />
            </span>
            <span className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-4">
              <span className="text-[1.05rem] leading-snug font-bold text-ink sm:text-[1.2rem]">{t.hero.tagline}</span>
              <span aria-hidden className="hidden h-6 w-px bg-line sm:block" />
              <span className="text-[0.95rem] leading-snug font-medium text-ink-soft sm:text-[1.05rem]">{t.hero.taglineSub}</span>
            </span>
          </div>

          {/* The three key points: three equal tiles in one row at every width,
              solid fruit colours with navy text, icon in a white circle and the bold
              title only (Faysal, 2026-12-03). */}
          <ul className="relative mt-8 grid max-w-[720px] grid-cols-3 gap-2.5 sm:mt-10 sm:gap-4">
            {t.hero.points.map((p, i) => {
              const Icon = POINT_ICONS[i];
              return (
                <li
                  key={p.title}
                  className={`flex flex-col items-center gap-2.5 rounded-panel bg-tone-solid px-2 py-4 text-center text-on-tone shadow-[0_5px_0_rgb(11_37_69/0.25)] sm:items-start sm:gap-3 sm:px-5 sm:py-5 sm:text-left ${tone(i)}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0b2545] sm:size-12">
                    <Icon weight="fill" className="size-6 sm:size-7" />
                  </span>
                  <span className="font-display text-[0.92rem] leading-snug font-extrabold min-[400px]:text-[0.98rem] sm:text-[1.12rem]">
                    {p.title}
                  </span>
                  {/* The second point also carries the age range. */}
                  {i === 1 && (
                    <span className="rounded-full bg-[#0b2545] px-3 py-0.5 text-[0.85rem] font-bold text-white sm:text-[0.95rem]">
                      {t.hero.ages}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <HeroPhoto />
      </div>
    </section>
  );
}

// Shapes are drawn in a 500 x 600 box. The cyan card has a slanted bottom
// edge that rises to the right; the navy shape sits behind, offset right and down.
const CARD =
  "M44 0 H366 Q410 0 410 44 V432 Q410 470 372 477 L42 540 Q0 548 0 506 V44 Q0 0 44 0 Z";
const BACK = "M150 70 H432 Q476 70 476 114 V532 Q476 576 432 576 H150 Q106 576 106 532 V114 Q106 70 150 70 Z";

function HeroPhoto() {
  return (
    <div className="relative order-first mx-auto mb-6 w-full max-w-[300px] lg:mb-0 sm:max-w-[400px] lg:order-none lg:mr-0 lg:max-w-[470px]">
      {/* Mango dot grid, bottom right, behind everything. */}
      <svg aria-hidden viewBox="0 0 120 120" className="absolute -right-3 -bottom-4 w-[28%] text-mango sm:-right-6 sm:-bottom-6">
        {Array.from({ length: 25 }, (_, i) => (
          <circle key={i} cx={12 + (i % 5) * 24} cy={12 + Math.floor(i / 5) * 24} r="4" fill="currentColor" />
        ))}
      </svg>

      <svg viewBox="0 0 500 600" role="img" aria-label="A smiling schoolboy with a backpack and books" className="relative block h-auto w-full">
        <defs>
          <clipPath id="hero-card">
            <path d={CARD} />
          </clipPath>
        </defs>
        <path d={BACK} className="fill-[#0b2545] dark:fill-[#24406b]" />
        {/* A page-coloured outline keeps a gap between the card and the navy shape. */}
        <path d={CARD} fill="var(--accent)" stroke="var(--page)" strokeWidth="18" paintOrder="stroke" />
        <g clipPath="url(#hero-card)">
          <circle cx="330" cy="120" r="150" fill="#ffffff" opacity="0.14" />
          <image href="/images/hero-boy.webp" x="52" y="30" width="300" height="802" preserveAspectRatio="xMidYMin meet" />
        </g>
      </svg>

      {/* Cambridge badge: large and prominent on the card's lower left corner
          (client asked for it to stand out, 2026-12-03). */}
      <div className="absolute -bottom-6 -left-3 flex items-center gap-4 rounded-panel bg-white px-5 py-3.5 shadow-[0_10px_30px_rgb(11_37_69/0.22)] ring-4 ring-[#22b8d6]/25 sm:-bottom-8 sm:-left-8 sm:gap-6 sm:px-7 sm:py-5">
        <Image
          src="/images/cambridge-english-qualifications.webp"
          alt="We prepare for Cambridge English Qualifications"
          width={1078}
          height={450}
          priority
          className="h-12 w-auto sm:h-[4.5rem]"
        />
        <span aria-hidden className="h-12 w-px bg-[#e5e5e5] sm:h-[4.5rem]" />
        <Image
          src="/images/cambridge-assessment-english.png"
          alt="Cambridge Assessment English"
          width={1009}
          height={1385}
          priority
          className="h-16 w-auto sm:h-24"
        />
      </div>
    </div>
  );
}
