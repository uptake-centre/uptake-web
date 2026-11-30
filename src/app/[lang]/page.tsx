import { getDict, isLang } from "@/content";
import { notFound } from "next/navigation";
import OfferBar from "@/components/layout/OfferBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Courses from "@/components/sections/Courses";
import Learn from "@/components/sections/Learn";
import Pathway from "@/components/sections/Pathway";
import Purpose from "@/components/sections/Purpose";
import Schedule from "@/components/sections/Schedule";
import Fees from "@/components/sections/Fees";
import Faq from "@/components/sections/Faq";
import Register from "@/components/sections/Register";
import FinalCta from "@/components/sections/FinalCta";

// Section order follows the client's corrected reference site: promise,
// courses, skills, Cambridge pathway, why us, schedule, fees, questions, sign-up.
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
        <Hero t={t} />
        <TrustStrip t={t} />
        <Courses />
        <Learn t={t} />
        <Pathway t={t} />
        <Purpose t={t} />
        <Schedule t={t} />
        <Fees t={t} />
        <Faq t={t} />
        <Register t={t} />
        <FinalCta t={t} />
      </main>
      <Footer t={t} lang={lang} />
      <FloatingWhatsApp t={t} />
    </>
  );
}
