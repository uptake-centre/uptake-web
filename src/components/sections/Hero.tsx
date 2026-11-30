import Image from "next/image";
import { CheckCircleIcon, GiftIcon, PlayIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { BlurText } from "@/components/motion/blur-text";
import VideoButton from "@/components/ui/VideoButton";
import type { Dict } from "@/content";
import { VIDEOS, waLink } from "@/lib/site";

export default function Hero({ t }: { t: Dict }) {
  return (
    <section className="container-page grid items-center gap-12 pt-10 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-20">
      <div>
        <p className="text-sm font-semibold text-accent-ink">{t.hero.eyebrow}</p>
        <BlurText
          as="h1"
          trigger="mount"
          text={t.hero.title}
          stagger={0.06}
          className="mt-4 font-display text-[2.25rem] leading-[1.2] font-semibold tracking-[-0.015em] text-ink text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
        />
        <p className="lead mt-6">{t.hero.subtitle}</p>
        <ul className="mt-6 grid gap-2.5">
          {t.hero.chips.map((c) => (
            <li key={c} className="flex gap-2.5 font-medium text-ink">
              <CheckCircleIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-accent" />
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent-ink">
          <GiftIcon weight="fill" className="size-4" />
          {t.hero.offer}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#register" className="btn btn-primary">
            {t.hero.primary}
          </a>
          <a href={waLink(t.wa.general)} target="_blank" rel="noopener" className="btn btn-secondary">
            <WhatsappLogoIcon weight="fill" className="size-5 text-whatsapp" />
            {t.hero.secondary}
          </a>
        </div>
        <p className="mt-4 text-sm text-ink-mute">{t.hero.note}</p>
      </div>

      {/* Hero asset: the real sample class. Poster is a placeholder until the
          client sends the 60-second class clip (and a still frame from it). */}
      <div>
        <VideoButton
          variant="poster"
          videoId={VIDEOS.sampleClass}
          label={t.hero.videoLabel}
          soonText={t.hero.videoSoon}
          closeLabel={t.video.close}
        >
          <div className="relative aspect-[1400/1382] w-full overflow-hidden rounded-panel bg-[#0066ee] sm:aspect-[4/3.4]">
            {/* Illustration: right half of flat-english-lessons-youtube-thumbnail/6589051.jpg */}
            <Image
              src="/images/hero-english.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full bg-surface/95 py-2 pr-5 pl-2 backdrop-blur">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 group-hover:scale-105">
                <PlayIcon weight="fill" className="size-4 translate-x-px" />
              </span>
              <span className="font-semibold text-ink">{t.hero.videoLabel}</span>
              <span className="ml-auto text-sm text-ink-mute">1:00</span>
            </div>
          </div>
        </VideoButton>
      </div>
    </section>
  );
}
