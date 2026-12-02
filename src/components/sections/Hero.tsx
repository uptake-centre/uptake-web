import Image from "next/image";
import { CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import FruitShapes from "@/components/ui/FruitShapes";
import Doodles, { Wave } from "@/components/ui/Doodles";
import { BlurText } from "@/components/motion/blur-text";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";
import { tone } from "@/lib/tones";

const POINT_ICONS = [CertificateIcon, ChatsCircleIcon, PuzzlePieceIcon];

export default function Hero({ t }: { t: Dict }) {
  // A solid cyan band with white doodles and a wavy bottom edge (idea from a
  // kids' centre Faysal liked, 2026-12-02). Cyan with dark ink is the same in
  // both themes: on-accent on accent is 7.8:1.
  return (
    <section className="relative bg-accent text-on-accent">
      <Doodles className="text-white/45" />
      <div className="container-page relative grid grid-cols-1 items-center gap-12 pt-10 pb-12 md:pt-16 md:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-20">
      <div className="relative min-w-0">
        <FruitShapes />
        <p className="relative flex w-fit rounded-full bg-white px-3.5 py-1 text-sm font-bold text-[#04161c] shadow-[0_3px_0_rgb(4_22_28/0.25)]">
          {t.hero.eyebrow}
        </p>
        <BlurText
          as="h1"
          trigger="mount"
          text={t.hero.title}
          stagger={0.06}
          className="relative mt-4 font-display text-[1.85rem] leading-[1.25] min-[400px]:text-[2.25rem] min-[400px]:leading-[1.2] font-bold tracking-[-0.015em] text-on-accent text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
        />
        <p className="lead relative mt-6 !text-on-accent">{t.hero.subtitle}</p>
        <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(t.wa.levelCheck)} target="_blank" rel="noopener" className="btn bg-[#17191a] text-white shadow-[0_4px_0_rgb(0_0_0/0.35)] hover:bg-black">
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {t.hero.primary}
          </a>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn bg-white text-[#17191a] shadow-[0_4px_0_rgb(4_22_28/0.25)] hover:bg-white/90">
            {t.hero.secondary}
          </a>
        </div>
      </div>

      {/* Hero asset: the Cambridge banner and Uptake's three key points.
          The campus map lives in its own section lower on the page. */}
      <div className="relative">
        {/* Chunky fruit blocks peeking out behind the card. */}
        <span aria-hidden className="absolute -top-4 -left-4 size-24 rounded-[28px] bg-mango sm:-top-6 sm:-left-6 sm:size-32" />
        <span aria-hidden className="absolute -right-4 bottom-10 size-20 rounded-full bg-blueberry sm:-right-6 sm:size-28" />
        <div className="relative overflow-hidden rounded-panel border-4 border-white bg-surface text-ink shadow-[0_10px_0_rgb(4_22_28/0.18)]">
          {/* Cambridge banner. Logos sit on white, as Cambridge's artwork expects. */}
          <div className="flex items-center justify-center gap-5 border-b border-line bg-white px-5 py-6 sm:gap-7 sm:px-8 sm:py-7">
            <Image
              src="/images/cambridge-english-qualifications.webp"
              alt="We prepare for Cambridge English Qualifications"
              width={1078}
              height={450}
              priority
              className="h-12 w-auto sm:h-16"
            />
            <span aria-hidden className="h-12 w-px bg-[#e5e5e5] sm:h-16" />
            <Image
              src="/images/cambridge-assessment-english.png"
              alt="Cambridge Assessment English"
              width={1009}
              height={1385}
              priority
              className="h-14 w-auto sm:h-[4.5rem]"
            />
          </div>
          <ul className="grid gap-1 p-3 sm:p-4">
            {t.hero.points.map((p, i) => {
              const Icon = POINT_ICONS[i];
              return (
                <li key={p.title} className={`flex items-start gap-4 rounded-field px-3 py-3.5 sm:px-4 sm:py-4 ${tone(i)}`}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tone-solid text-on-tone shadow-[0_3px_0_rgb(4_22_28/0.18)]">
                    <Icon weight="fill" className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.05rem] leading-snug font-bold text-ink">{p.title}</span>
                    <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft">{p.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      </div>
      <Wave className="-mb-px text-page" />
    </section>
  );
}
