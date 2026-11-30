"use client";

import { BlurAccordion } from "@/components/motion/blur-accordion";
import type { Dict } from "@/content";

export default function Faq({ t }: { t: Dict }) {
  return (
    <section id="faq" className="section scroll-mt-20 border-t border-line bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2 className="h2 mt-3">{t.faq.title}</h2>
        </div>
        <BlurAccordion
          className="w-full max-w-none gap-1 rounded-panel bg-transparent p-0 shadow-none dark:bg-transparent [&_button]:text-[1.02rem] [&_button]:leading-snug [&_[role=region]>div]:text-[0.98rem] [&_[role=region]>div]:text-ink-soft"
          items={t.faq.items.map((item, i) => ({ id: `faq-${i}`, title: item.q, content: item.a }))}
          blur={5}
        />
      </div>
    </section>
  );
}
