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
import CourseFacts from "@/components/sections/CourseFacts";
import Schedule from "@/components/sections/Schedule";
import Fees from "@/components/sections/Fees";
import PathwaySafety from "@/components/sections/PathwaySafety";
import ParentResources from "@/components/sections/ParentResources";
import Faq from "@/components/sections/Faq";
import CampusLocation from "@/components/sections/CampusLocation";
import FinalCta from "@/components/sections/FinalCta";
import PromoPopup from "@/components/layout/PromoPopup";
import { PROMO } from "@/content/promo";

// Order (Faysal, 2026-11-30, courses moved up 2026-12-02): promise, courses,
// highlights, course facts, what they learn, why us,
// proof (teachers, progress), schedule, price, reassurance, campus map.
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const altHref = lang === "bn" ? "/en" : "/bn";

  return (
    <>
      <OfferBar t={t} />
      <Header t={t} lang={lang} altHref={altHref} />
      <main>
        <Hero t={t} />
        <Levels t={t} />
        <TrustStrip t={t} />
        <CourseFacts t={t} />
        <Problems t={t} />
        <Method t={t} />
        <InsideClass t={t} />
        <Teachers t={t} />
        <Progress t={t} />
        <Schedule t={t} />
        <Fees t={t} />
        <PathwaySafety t={t} />
        <ParentResources t={t} />
        <Faq t={t} />
        <CampusLocation t={t} />
        <FinalCta t={t} />
      </main>
      <Footer t={t} lang={lang} />
      <FloatingWhatsApp t={t} />
      <PromoPopup promo={PROMO} lang={lang} />
    </>
  );
}
