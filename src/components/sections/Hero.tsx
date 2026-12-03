import Image from "next/image";
import { CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { BlurText } from "@/components/motion/blur-text";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";
import { tone } from "@/lib/tones";

const POINT_ICONS = [CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon];

// Hero (Faysal, 2026-12-03, from a kids' school reference): copy on the left
// (eyebrow badge, headline, intro, buttons, then the three key points as a
// chip row), and on the right a photo of a boy inside a rounded cyan card,
// with a deep navy offset shape behind it and a mango dot grid.
export default function Hero({ t }: { t: Dict }) {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative grid grid-cols-1 items-center gap-10 pt-8 pb-10 md:pt-14 md:pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-16 lg:pb-20">
        <div className="relative min-w-0">
          <p className="flex w-fit rounded-full bg-mango-soft px-3.5 py-1 text-sm font-bold text-[var(--mango-ink)]">
            {t.hero.eyebrow}
          </p>
          <BlurText
            as="h1"
            trigger="mount"
            text={t.hero.title}
            stagger={0.06}
            className="relative mt-5 font-display text-[1.85rem] leading-[1.25] min-[400px]:text-[2.25rem] min-[400px]:leading-[1.2] font-bold tracking-[-0.015em] text-ink text-balance sm:text-5xl lg:text-[3.3rem] lg:leading-[1.14]"
          />
          <div className="relative mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn btn-primary shadow-[0_4px_0_var(--accent-strong)]">
              <WhatsappLogoIcon weight="fill" className="size-5" />
              {t.hero.primary}
            </a>
            <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-secondary bg-surface">
              {t.hero.secondary}
            </a>
          </div>

          {/* The three key points: three equal tiles in one row at every width,
              icon on top and the bold title only (Faysal, 2026-12-03). */}
          <ul className="relative mt-8 grid grid-cols-3 gap-2.5 sm:mt-10 sm:gap-4">
            {t.hero.points.map((p, i) => {
              const Icon = POINT_ICONS[i];
              return (
                <li
                  key={p.title}
                  className={`flex flex-col items-center gap-2.5 rounded-panel bg-tone-soft px-2 py-4 text-center sm:items-start sm:gap-3 sm:px-4 sm:py-5 sm:text-left ${tone(i)}`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-tone-solid text-on-tone shadow-[0_3px_0_rgb(11_37_69/0.15)] sm:size-12">
                    <Icon weight="fill" className="size-5 sm:size-6" />
                  </span>
                  <span className="font-display text-[0.8rem] leading-snug font-bold text-ink min-[400px]:text-[0.86rem] sm:text-[0.98rem]">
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
    <div className="relative order-first mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:order-none lg:mr-0 lg:max-w-[470px]">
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

      {/* Cambridge badge floats on the card's lower left corner. */}
      <div className="absolute -bottom-3 -left-2 flex items-center gap-3 rounded-panel bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgb(11_37_69/0.18)] sm:-left-6 sm:gap-4 sm:px-5 sm:py-3">
        <Image
          src="/images/cambridge-english-qualifications.webp"
          alt="We prepare for Cambridge English Qualifications"
          width={1078}
          height={450}
          priority
          className="h-8 w-auto sm:h-11"
        />
        <span aria-hidden className="h-8 w-px bg-[#e5e5e5] sm:h-11" />
        <Image
          src="/images/cambridge-assessment-english.png"
          alt="Cambridge Assessment English"
          width={1009}
          height={1385}
          priority
          className="h-10 w-auto sm:h-13"
        />
      </div>
    </div>
  );
}
