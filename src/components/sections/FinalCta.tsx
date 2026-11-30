import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";

export default function FinalCta({ t }: { t: Dict }) {
  return (
    <section className="section container-page">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="h2">{t.finalCta.title}</h2>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(t.wa.book)} target="_blank" rel="noopener" className="btn btn-primary">
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {t.finalCta.primary}
          </a>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-secondary">
            {t.finalCta.secondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
