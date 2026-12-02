import Image from "next/image";
import { ArrowUpRightIcon, MapPinIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import CampusMap from "@/components/ui/CampusMap";
import FruitShapes from "@/components/ui/FruitShapes";
import Doodles, { Wave } from "@/components/ui/Doodles";
import { BlurText } from "@/components/motion/blur-text";
import type { Dict } from "@/content";
import { CAMPUS } from "@/content/courses";
import { REGISTER_URL, waLink } from "@/lib/site";
import { tone } from "@/lib/tones";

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
        {/* Cambridge badge. Logos sit on white in both themes, as Cambridge's artwork expects. */}
        <div className="mb-7 inline-flex items-center gap-4 rounded-panel border border-line bg-white px-5 py-3 shadow-[0_6px_20px_-12px_rgb(0_0_0/0.25)]">
          <Image
            src="/images/cambridge-english-qualifications.webp"
            alt="We prepare for Cambridge English Qualifications"
            width={1078}
            height={450}
            priority
            className="h-10 w-auto sm:h-12"
          />
          <span aria-hidden className="h-10 w-px bg-[#e5e5e5] sm:h-12" />
          <Image
            src="/images/cambridge-assessment-english.png"
            alt="Cambridge Assessment English"
            width={1009}
            height={1385}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </div>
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

      {/* Hero asset: a drawn map of the campus location; the strip below opens the client's Google Maps pin. */}
      <div className="relative">
        {/* Chunky fruit blocks peeking out behind the map card. */}
        <span aria-hidden className="absolute -top-4 -left-4 size-24 rounded-[28px] bg-mango sm:-top-6 sm:-left-6 sm:size-32" />
        <span aria-hidden className="absolute -right-4 bottom-10 size-20 rounded-full bg-blueberry sm:-right-6 sm:size-28" />
        <div className="relative overflow-hidden rounded-panel border-4 border-white bg-surface shadow-[0_10px_0_rgb(4_22_28/0.18)]">
          <CampusMap
            label={`${t.hero.map.title}, ${t.hero.map.address}`}
            className="block aspect-[4/3] w-full bg-sunken sm:aspect-[4/2.9]"
          />
          <a
            href={CAMPUS.mapUrl}
            target="_blank"
            rel="noopener"
            className="group flex items-center gap-3 border-t border-line px-4 py-3.5 transition-colors hover:bg-sunken"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
              <MapPinIcon weight="fill" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink">{t.hero.map.title}</span>
              <span lang="en" className="block text-sm text-ink-mute">
                {t.hero.map.address}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-accent-ink sm:inline-flex">
              {t.hero.map.open}
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <ArrowUpRightIcon aria-hidden className="size-5 shrink-0 text-accent-ink sm:hidden" />
          </a>
        </div>
        <ul className="relative mt-4 grid grid-cols-3 gap-2 text-center">
          {t.hero.chips.map((c, i) => (
            <li
              key={c}
              className={`rounded-full bg-tone-solid px-2 py-2 text-[0.82rem] font-bold text-on-tone sm:text-sm ${tone(i)}`}
            >
              {c}
            </li>
          ))}
        </ul>

      </div>
      </div>
      <Wave className="-mb-px text-page" />
    </section>
  );
}
