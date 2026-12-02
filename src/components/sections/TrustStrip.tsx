import { CertificateIcon, ChalkboardTeacherIcon, StairsIcon, UsersThreeIcon } from "@phosphor-icons/react/ssr";
import type { Dict } from "@/content";
import { tone } from "@/lib/tones";

const ICONS = [UsersThreeIcon, ChalkboardTeacherIcon, StairsIcon, CertificateIcon];

export default function TrustStrip({ t }: { t: Dict }) {
  return (
    <section aria-label="Highlights" className="bg-accent text-on-accent">
      <ul className="container-page grid grid-cols-2 gap-y-8 py-8 md:grid-cols-4 md:divide-x md:divide-on-accent/20 md:py-10">
        {t.trust.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li key={item.title} className={`flex items-start gap-3 md:px-6 md:first:pl-0 md:last:pr-0 ${tone(i)}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tone-solid text-on-tone shadow-[0_3px_0_rgb(4_22_28/0.35)]">
                <Icon weight="fill" className="size-[22px]" />
              </span>
              <div>
                <p className="font-bold leading-snug">{item.title}</p>
                <p className="mt-0.5 text-sm font-medium">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
