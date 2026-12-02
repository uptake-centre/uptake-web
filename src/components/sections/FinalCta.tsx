import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";

export default function FinalCta({ t }: { t: Dict }) {
  return (
    <section className="section container-page">
      <Reveal className="relative mx-auto overflow-hidden rounded-panel bg-accent px-6 py-12 text-center text-on-accent md:px-12 md:py-16">
        <span aria-hidden className="absolute -top-8 -left-8 size-28 rounded-full bg-mango" />
        <span aria-hidden className="absolute -right-6 -bottom-10 size-32 rounded-[32px] bg-strawberry rotate-12" />
        <span aria-hidden className="absolute top-6 right-10 size-6 rounded-full bg-lime" />
        <h2 className="h2 relative mx-auto max-w-3xl !text-on-accent">{t.finalCta.title}</h2>
        <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(t.wa.book)} target="_blank" rel="noopener" className="btn bg-on-accent text-white hover:bg-[#071a33]">
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {t.finalCta.primary}
          </a>
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn bg-white text-on-accent hover:bg-white/85">
            {t.finalCta.secondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
