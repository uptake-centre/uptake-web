import { ArrowUpRightIcon, MapPinIcon } from "@phosphor-icons/react/ssr";
import CampusMap from "@/components/ui/CampusMap";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { CAMPUS } from "@/content/courses";

// The campus map, moved out of the hero (Faysal, 2026-12-02). The strip under
// the drawing opens the client's Google Maps pin.
export default function CampusLocation({ t }: { t: Dict }) {
  return (
    <section id="campus" className="section">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="h2">{t.location.title}</h2>
          <p className="lead mt-5">{t.location.body}</p>
        </Reveal>

        <Reveal delay={0.08} className="relative">
          <span aria-hidden className="absolute -top-4 -right-4 size-20 rounded-[24px] bg-mango sm:-top-6 sm:-right-6 sm:size-28" />
          <div className="relative overflow-hidden rounded-panel border-4 border-white bg-surface shadow-[0_10px_0_rgb(4_22_28/0.12)]">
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
        </Reveal>
      </div>
    </section>
  );
}
