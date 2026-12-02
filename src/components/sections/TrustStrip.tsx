import { CertificateIcon, ChalkboardTeacherIcon, StairsIcon, UsersThreeIcon } from "@phosphor-icons/react/ssr";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

const ICONS = [UsersThreeIcon, ChalkboardTeacherIcon, StairsIcon, CertificateIcon];

export default function TrustStrip({ t }: { t: Dict }) {
  return (
    <section aria-label="Highlights" className="border-y border-line bg-surface">
      <ul className="container-page grid grid-cols-2 gap-y-8 py-8 md:grid-cols-4 md:divide-x md:divide-line md:py-10">
        {t.trust.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li key={item.title} className={`flex items-start gap-3 md:px-6 md:first:pl-0 md:last:pr-0 ${tone(i)}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tone-soft text-tone-ink">
                <Icon weight="duotone" className="size-[22px]" />
              </span>
              <div>
                <p className="font-semibold leading-snug text-ink">{item.title}</p>
                <p className="mt-0.5 text-sm text-ink-mute">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
