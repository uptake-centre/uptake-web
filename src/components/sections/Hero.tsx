import Image from "next/image";
import { CertificateIcon, ChatsCircleIcon, GraduationCapIcon, PuzzlePieceIcon } from "@phosphor-icons/react/ssr";
import { BlurText } from "@/components/motion/blur-text";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

const POINT_ICONS = [CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon];
// The three lines are centred, each with a small tilt so the headline still
// reads playful (Faysal, 2026-12-03: centred instead of stepping right).
const LINE_STYLES = [
  "text-[#0b2545] dark:text-ink",
  "-rotate-[1.5deg] text-[#1a9dba] dark:text-[#4cc8e6]",
  "rotate-[1deg] text-[#e2486a] dark:text-[#ff8fa3]",
];

// Hero (Faysal, 2026-12-03, from a kids' school reference): copy on the left
// (headline, then the three key points as tiles; the free class and
// register buttons live in the header, Faysal 2026-12-03), and on the right a photo of a boy inside a rounded cyan card,
// with a deep navy offset shape behind it and a mango dot grid.
export default function Hero({ t }: { t: Dict }) {
  return (
    <section className="relative overflow-hidden">
      {/* Same 1200px container as the header, so on desktop the headline starts
          in line with the logo and the photo ends in line with the header
          buttons: the hero sits centred on wide screens (Faysal, 2026-12-05). */}
      <div className="container-page relative grid grid-cols-1 items-center gap-10 pt-8 pb-10 md:pt-16 md:pb-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pt-24 lg:pb-20 xl:pt-28">
        <div className="relative min-w-0">
          {/* Headline and info card share a fit-width box, so the card centres
              under the headline (Faysal, 2026-12-03). */}
          <div className="mx-auto w-fit max-w-full lg:mx-0">
            {/* Headline in three coloured lines (Faysal, 2026-12-03, idea from a
                kids' centre hero): navy, teal, strawberry. All pass AA for large text.
                On phones the size scales with the screen width so the longest line
                (about 9.7em) never wraps, down to 320px (Faysal, 2026-12-03). */}
            <h1 aria-label={t.hero.title} className="font-display text-[clamp(1.5rem,calc(10.4vw-0.25rem),2.75rem)] leading-[1.2] font-extrabold tracking-[-0.015em] sm:text-[3.6rem] lg:text-[3.6rem] lg:leading-[1.14] xl:text-[4.4rem]">
              {/* Each line has its own size (t.hero.titleScale, Faysal 2026-12-05):
                  a smaller lead-in, then bigger words, all about 7em wide. */}
              {t.hero.titleLines.map((line, i) => (
                <span key={line} className="block" style={{ fontSize: `${t.hero.titleScale[i]}em` }}>
                  <BlurText
                    as="span"
                    trigger="mount"
                    text={line}
                    delay={i * 0.18}
                    stagger={0.06}
                    className={`mx-auto block w-fit origin-center ${LINE_STYLES[i]}`}
                  />
                </span>
              ))}
            </h1>

            {/* Programme name and age range under the headline (client, 2026-12-03):
                one slim white card (one line from sm up, two tight lines on phones), a cap icon, the programme name and the
              ages after a divider (kept low, Faysal 2026-12-03). */}
            <div className="mx-auto mt-4 flex w-fit max-w-full items-center gap-2.5 rounded-2xl border border-line bg-surface py-1.5 pr-4 pl-1.5 sm:rounded-full shadow-[0_4px_14px_rgb(11_37_69/0.07)] sm:mt-5 sm:gap-3 sm:pr-5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[#0b2545] sm:size-9">
                <GraduationCapIcon weight="fill" className="size-[1.1rem] sm:size-5" />
              </span>
              <span className="flex min-w-0 flex-col items-center text-center sm:flex-row sm:gap-3">
                <span className="text-[0.92rem] leading-tight font-bold whitespace-nowrap text-ink sm:text-[1.05rem]">{t.hero.tagline}</span>
                <span aria-hidden className="hidden h-5 w-px shrink-0 bg-line sm:block" />
                <span className="text-[0.8rem] leading-tight font-medium whitespace-nowrap text-ink-soft sm:text-[0.98rem]">{t.hero.taglineSub}</span>
              </span>
            </div>
          </div>

          {/* The three key points: three equal tiles in one row at every width,
              white tiles with a fruit-colour border and icon circle, dark text for
              contrast, no drop shadow (Faysal, 2026-12-03). */}
          <ul className="relative mt-8 grid max-w-[720px] grid-cols-3 gap-2.5 sm:mt-10 sm:gap-4">
            {t.hero.points.map((p, i) => {
              const Icon = POINT_ICONS[i];
              return (
                <li
                  key={p.title}
                  className={`flex flex-col items-center gap-2.5 rounded-panel border-2 border-tone bg-surface px-2 py-4 text-center text-ink sm:items-start sm:gap-3 sm:px-5 sm:py-5 sm:text-left ${tone(i)}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tone-solid text-on-tone sm:size-12">
                    <Icon weight="fill" className="size-6 sm:size-7" />
                  </span>
                  <span className="font-display text-[0.92rem] leading-snug font-extrabold min-[400px]:text-[0.98rem] sm:text-[1.12rem]">
                    {p.title}
                  </span>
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
    <div className="relative order-first mx-auto mb-6 w-full max-w-[300px] sm:max-w-[400px] lg:order-none lg:mr-0 lg:mb-0 lg:w-[380px] lg:max-w-none xl:w-[440px]">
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
      <div className="absolute -bottom-6 -left-3 flex items-center gap-4 py-3.5 pr-5 pl-10 drop-shadow-[0_10px_18px_rgb(11_37_69/0.2)] sm:-bottom-8 sm:-left-8 sm:gap-6 sm:py-5 sm:pr-7 sm:pl-14">
        {/* The badge's own outline has a triangle notch cut into its left edge, so
            it reads like a tag pointing at Cambridge (Faysal, 2026-12-03). Drawn as
            an SVG that stretches with the badge; the stroke keeps 3px at any size. */}
        <svg aria-hidden viewBox="0 0 360 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <path
            d="M20 1.5 H340 Q358.5 1.5 358.5 20 V100 Q358.5 118.5 340 118.5 H20 Q4 118.5 9 104 L30 60 L9 16 Q4 1.5 20 1.5 Z"
            fill="#ffffff"
            stroke="#22b8d6"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <Image
          src="/images/cambridge-english-qualifications.webp"
          alt="We prepare for Cambridge English Qualifications"
          width={1078}
          height={450}
          priority
          className="relative h-12 w-auto sm:h-[4.5rem]"
        />
        <span aria-hidden className="relative h-12 w-px bg-[#e5e5e5] sm:h-[4.5rem]" />
        <Image
          src="/images/cambridge-assessment-english.png"
          alt="Cambridge Assessment English"
          width={1009}
          height={1385}
          priority
          className="relative h-16 w-auto sm:h-24"
        />
      </div>
    </div>
  );
}
