import type { Lang } from "./types";

// Homepage promo popup (Faysal, 2026-12-15). Everything the popup shows lives
// in this one object, so an admin portal can later serve the same shape
// (from an API or CMS) and PromoPopup only needs a different source.
export type PromoCopy = {
  badge: string;
  /** Big number in the sticker, e.g. "৭৫%". */
  highlight: string;
  /** Small word under the number, e.g. "ছাড়". */
  highlightLabel: string;
  lead: string;
  title: string;
  priceLabel: string;
  /** Full price, shown struck through. */
  oldPrice: string;
  newPrice: string;
  note: string;
  cta: string;
  dismiss: string;
  close: string;
};

export type Promo = {
  /** Change the id when the offer changes, so people who closed the old one see the new one. */
  id: string;
  enabled: boolean;
  /** Seconds after landing before the popup opens. */
  delaySeconds: number;
  /** ISO dates (Asia/Dhaka). Outside this window the popup stays hidden. */
  startsAt: string;
  endsAt: string;
  /** Empty means the site's registration form (REGISTER_URL). */
  ctaHref: string;
  copy: Record<Lang, PromoCopy>;
};

export const PROMO: Promo = {
  id: "admission-75-dec-jan-2027",
  enabled: true,
  delaySeconds: 3,
  startsAt: "2026-12-01T00:00:00+06:00",
  endsAt: "2027-01-31T23:59:59+06:00",
  ctaHref: "",
  copy: {
    bn: {
      badge: "ডিসেম্বর ও জানুয়ারি স্পেশাল",
      highlight: "৭৫%",
      highlightLabel: "ছাড়",
      lead: "ডিসেম্বর ও জানুয়ারিতে ভর্তি হলেই",
      title: "ভর্তি ফিতে ৭৫% ছাড়!",
      priceLabel: "ভর্তি ফি",
      oldPrice: "৳৮,০০০",
      newPrice: "৳২,০০০",
      note: "অফার চলবে ৩১ জানুয়ারি পর্যন্ত। আসন সীমিত।",
      cta: "এখনই ভর্তি হোন",
      dismiss: "পরে দেখব",
      close: "বন্ধ করুন",
    },
    en: {
      badge: "December and January special",
      highlight: "75%",
      highlightLabel: "off",
      lead: "Join in December or January and get",
      title: "75% off the admission fee!",
      priceLabel: "Admission fee",
      oldPrice: "৳8,000",
      newPrice: "৳2,000",
      note: "Offer ends 31 January. Seats are limited.",
      cta: "Enrol now",
      dismiss: "Maybe later",
      close: "Close",
    },
  },
};
