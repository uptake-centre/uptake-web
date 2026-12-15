"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRightIcon, CalendarCheckIcon, SparkleIcon, XIcon } from "@phosphor-icons/react";
import Doodles, { Wave } from "@/components/ui/Doodles";
import type { Lang } from "@/content";
import type { Promo } from "@/content/promo";
import { REGISTER_URL } from "@/lib/site";

// A sticker-style starburst behind the discount number.
const BURST = (() => {
  const pts: string[] = [];
  const n = 14;
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? 50 : 43;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
})();

// Homepage offer popup (Faysal, 2026-12-15). Opens a few seconds after
// landing, once per browser session, and only while the offer is running.
// All content comes from the promo object, so the admin portal can feed it later.
export default function PromoPopup({ promo, lang }: { promo: Promo; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const c = promo.copy[lang];
  const storageKey = `promo-dismissed:${promo.id}`;

  useEffect(() => {
    if (!promo.enabled) return;
    const now = Date.now();
    if (now < Date.parse(promo.startsAt) || now > Date.parse(promo.endsAt)) return;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {}
    const timer = window.setTimeout(() => setOpen(true), promo.delaySeconds * 1000);
    return () => window.clearTimeout(timer);
  }, [promo, storageKey]);

  // Fade and lift in on the frame after mounting.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setShown(true));
    dialogRef.current?.focus({ preventScroll: true });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const close = useCallback(() => {
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {}
    setShown(false);
    window.setTimeout(() => setOpen(false), 200);
  }, [storageKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#0b2545]/55 p-4 backdrop-blur-[2px] transition-opacity duration-200 ${shown ? "opacity-100" : "opacity-0"}`}
      onClick={close}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        style={{ outline: "none" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[420px] overflow-hidden rounded-panel bg-surface shadow-[0_24px_60px_-12px_rgb(11_37_69/0.45)] transition-[transform,opacity] duration-300 ease-out-soft motion-reduce:transition-none ${shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"}`}
      >
        {/* Cyan band like the hero, white doodles and a wavy bottom edge. */}
        <div className="relative bg-accent px-6 pt-6 pb-2 text-center text-[#0b2545]">
          <Doodles set="footer" className="text-white/45" />
          <button
            type="button"
            onClick={close}
            aria-label={c.close}
            className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-[#0b2545] transition-colors hover:bg-white"
          >
            <XIcon weight="bold" className="size-4" />
          </button>

          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-[#0b2545] px-3.5 py-1 text-[0.8rem] font-semibold text-white">
            <SparkleIcon weight="fill" className="size-3.5 text-mango" />
            {c.badge}
          </span>

          <div className="relative mx-auto mt-4 mb-1 size-40 -rotate-6 sm:size-44">
            <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full drop-shadow-[0_6px_0_rgb(11_37_69/0.18)]">
              <polygon points={BURST} fill="var(--mango)" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#0b2545" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="2 2" />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
              <span className="text-[3.1rem] font-extrabold tracking-tight sm:text-[3.4rem]">{c.highlight}</span>
              <span className="mt-1 text-2xl font-extrabold">{c.highlightLabel}</span>
            </span>
          </div>
        </div>
        <Wave className="-mt-px rotate-180 text-accent" />

        <div className="px-6 pt-3 pb-6 text-center">
          <p className="text-[0.98rem] font-medium text-ink-soft">{c.lead}</p>
          <h2 id="promo-title" className="mt-1 text-[1.65rem] leading-snug font-extrabold text-ink sm:text-[1.8rem]">
            {c.title}
          </h2>

          <div className="mx-auto mt-4 flex w-fit items-center gap-3 rounded-full tone-strawberry bg-tone-soft py-2 pr-5 pl-4">
            <span className="text-sm font-medium text-ink-soft">{c.priceLabel}</span>
            <s className="text-base font-semibold text-ink-mute decoration-strawberry decoration-2">{c.oldPrice}</s>
            <ArrowRightIcon aria-hidden weight="bold" className="size-4 text-ink-mute" />
            <span className="text-2xl font-extrabold text-tone-ink">{c.newPrice}</span>
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-ink-mute">
            <CalendarCheckIcon aria-hidden weight="fill" className="size-4 shrink-0 text-accent-ink" />
            {c.note}
          </p>

          <a
            href={promo.ctaHref || REGISTER_URL}
            target="_blank"
            rel="noopener"
            onClick={close}
            className="group mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-bold text-on-accent transition-colors hover:bg-accent-strong"
          >
            {c.cta}
            <ArrowRightIcon weight="bold" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button type="button" onClick={close} className="mt-2 h-10 w-full rounded-full text-sm font-medium text-ink-mute transition-colors hover:text-ink">
            {c.dismiss}
          </button>
        </div>
      </div>
    </div>
  );
}
