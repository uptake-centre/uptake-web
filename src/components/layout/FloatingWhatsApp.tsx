import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import type { Dict } from "@/content";
import { waLink } from "@/lib/site";

// Thumb-reach shortcut on phones, where the header CTA is hidden.
export default function FloatingWhatsApp({ t }: { t: Dict }) {
  return (
    <a
      href={waLink(t.wa.levelCheck)}
      target="_blank"
      rel="noopener"
      aria-label={t.hero.primary}
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-[0_8px_24px_-8px_rgb(14_142_179/0.55)] transition-transform active:scale-95 md:hidden"
    >
      <WhatsappLogoIcon weight="fill" className="size-7" />
    </a>
  );
}
