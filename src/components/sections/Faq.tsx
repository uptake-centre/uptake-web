"use client";

import { BlurAccordion } from "@/components/motion/blur-accordion";
import type { Dict } from "@/content";

// Questions as separate white cards on a warm mango tint.
export default function Faq({ t }: { t: Dict }) {
  return (
    <section id="faq" className="section bg-mango-soft">
      <div className="container-page">
        <h2 className="h2 text-center">{t.faq.title}</h2>
        <BlurAccordion
          className="mx-auto mt-10 w-full max-w-3xl gap-3 rounded-none bg-transparent p-0 shadow-none dark:bg-transparent [&>div]:border-2 [&>div]:border-mango/40 [&>div]:bg-surface [&_button]:text-[1.02rem] [&_button]:leading-snug [&_button]:font-semibold [&_[role=region]>div]:text-[0.98rem] [&_[role=region]>div]:text-ink-soft"
          items={t.faq.items.map((item, i) => ({ id: `faq-${i}`, title: item.q, content: item.a }))}
          blur={5}
        />
      </div>
    </section>
  );
}
