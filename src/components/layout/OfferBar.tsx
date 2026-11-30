import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { Dict } from "@/content";
import { REGISTER_URL } from "@/lib/site";

// The whole bar is one link so it stays a single tap target on phones.
export default function OfferBar({ t }: { t: Dict }) {
  return (
    <a href={REGISTER_URL} target="_blank" rel="noopener" className="group block bg-accent text-on-accent">
      <span className="container-page flex min-h-10 items-center justify-center gap-x-3 py-2 text-center text-[0.85rem] sm:text-sm">
        <span className="font-medium">{t.offerBar.text}</span>
        <span className="hidden items-center gap-1 font-semibold underline decoration-on-accent/50 underline-offset-4 group-hover:decoration-on-accent sm:inline-flex">
          {t.offerBar.cta}
        </span>
        <ArrowRightIcon aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
