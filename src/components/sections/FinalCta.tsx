import Link from "next/link";
import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import type { Dict, Lang } from "@/content";
import { waLink } from "@/lib/site";

export default function FinalCta({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section className="section container-page">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="h2">{t.finalCta.title}</h2>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(t.wa.book)} target="_blank" rel="noopener" className="btn btn-primary">
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {t.finalCta.primary}
          </a>
          <Link href={`/${lang}/register`} className="btn btn-secondary">
            {t.finalCta.secondary}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
