import { CertificateIcon, ChalkboardTeacherIcon, StairsIcon, UsersThreeIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

const ICONS = [UsersThreeIcon, ChalkboardTeacherIcon, StairsIcon, CertificateIcon];

// Highlights as chunky rounded stat pills, one fruit each. Only facts the
// client has given (batch size, days, courses, certificate), no made-up stats.
export default function TrustStrip({ t }: { t: Dict }) {
  return (
    <section aria-label="Highlights" className="container-page pb-4 md:pb-8">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {t.trust.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.05}
              className={`flex flex-col items-center gap-2 rounded-[28px] bg-tone-solid px-4 py-5 text-center text-on-tone shadow-[0_5px_0_color-mix(in_oklab,var(--tone-solid)_62%,black)] md:flex-row md:gap-3 md:rounded-full md:py-3 md:pr-6 md:pl-3 md:text-left ${tone(i)}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/30">
                <Icon weight="fill" className="size-6" />
              </span>
              <span>
                <span className="block font-display text-lg leading-snug font-extrabold">{item.title}</span>
                <span className="block text-sm leading-snug font-medium">{item.text}</span>
              </span>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
