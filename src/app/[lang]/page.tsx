import { getDict, isLang } from "@/content";
import { notFound } from "next/navigation";
import OfferBar from "@/components/layout/OfferBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Problems from "@/components/sections/Problems";
import Method from "@/components/sections/Method";
import InsideClass from "@/components/sections/InsideClass";
import Teachers from "@/components/sections/Teachers";
import Progress from "@/components/sections/Progress";
import Levels from "@/components/sections/Levels";
import Schedule from "@/components/sections/Schedule";
import Fees from "@/components/sections/Fees";
import PathwaySafety from "@/components/sections/PathwaySafety";
import ParentResources from "@/components/sections/ParentResources";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

// Order follows the parent's decision path: promise, worry, method, proof
// (teachers, progress), what they get (levels, schedule), price, reassurance.
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const altHref = lang === "bn" ? "/en" : "/bn";

  return (
    <>
      <OfferBar t={t} lang={lang} />
      <Header t={t} lang={lang} altHref={altHref} />
      <main>
        <Hero t={t} lang={lang} />
        <TrustStrip t={t} />
        <Problems t={t} />
        <Method t={t} lang={lang} />
        <InsideClass t={t} />
        <Teachers t={t} />
        <Progress t={t} />
        <Levels t={t} lang={lang} />
        <Schedule t={t} lang={lang} />
        <Fees t={t} lang={lang} />
        <PathwaySafety t={t} />
        <ParentResources t={t} lang={lang} />
        <Faq t={t} />
        <FinalCta t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} />
      <FloatingWhatsApp t={t} />
    </>
  );
}
