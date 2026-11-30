import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict } from "@/content";
import { REGISTER_URL, waLink } from "@/lib/site";

export default function FinalCta({ t }: { t: Dict }) {
  const c = t.finalCta;
  return (
    <section className="section container-page">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 className="h2 mt-3">{c.title}</h2>
        <p className="lead mx-auto mt-5">{c.body}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={REGISTER_URL} target="_blank" rel="noopener" className="btn btn-primary">
            {c.primary}
          </a>
          <a href={waLink(t.wa.book)} target="_blank" rel="noopener" className="btn btn-secondary">
            <WhatsappLogoIcon weight="fill" className="size-5 text-whatsapp" />
            {c.secondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
