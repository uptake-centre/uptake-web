"use client";

import { BlurAccordion } from "@/components/motion/blur-accordion";
import type { Dict } from "@/content";

export default function Faq({ t }: { t: Dict }) {
  return (
    <section id="faq" className="section border-t border-line bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="h2">{t.faq.title}</h2>
        <BlurAccordion
          className="w-full max-w-none gap-1 rounded-panel bg-transparent p-0 shadow-none dark:bg-transparent [&_button]:text-[1.02rem] [&_button]:leading-snug [&_[role=region]>div]:text-[0.98rem] [&_[role=region]>div]:text-ink-soft"
          items={t.faq.items.map((item, i) => ({ id: `faq-${i}`, title: item.q, content: item.a }))}
          blur={5}
        />
      </div>
    </section>
  );
}
