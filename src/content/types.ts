export type Lang = "bn" | "en";

export const LANGS: Lang[] = ["bn", "en"];

/** Bangla is the default: "/" redirects here and it is the hreflang x-default. */
export const DEFAULT_LANG: Lang = "bn";

export type Dict = {
  meta: { title: string; description: string; keywords: string[] };
  nav: {
    links: { id: string; label: string }[];
    register: string;
    whatsapp: string;
    menu: string;
    close: string;
    switchTo: string;
    call: string;
  };
  offerBar: { text: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chips: string[];
    offer: string;
    primary: string;
    secondary: string;
    note: string;
    videoLabel: string;
    videoSoon: string;
  };
  stats: { title: string; text: string }[];
  learn: { eyebrow: string; title: string; sub: string; items: { title: string; text: string }[]; tagline: string };
  pathway: {
    eyebrow: string;
    title: string;
    body: string;
    offeredLabel: string;
    futureLabel: string;
    offeredTitle: string;
    offeredBody: string;
    sameTitle: string;
    benefits: { title: string; text: string }[];
    examNote: string;
  };
  modes: {
    campus: { badge: string; title: string; text: string; address: string };
    online: { badge: string; title: string; text: string };
  };
  purpose: {
    eyebrow: string;
    title: string;
    sub: string;
    whyLabel: string;
    items: { title: string; text: string; why: string }[];
    closing: string;
  };
  schedule: {
    eyebrow: string;
    title: string;
    body: string;
    weekTitle: string;
    days: { label: string; day: string }[];
    dayNote: string;
    lengthTitle: string;
    length: string;
    lengthNote: string;
    note: string;
  };
  fees: {
    eyebrow: string;
    title: string;
    items: { label: string; value: string }[];
    payment: string;
    cta: string;
    stepsTitle: string;
    stepsSub: string;
    steps: { title: string; text: string }[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  register: {
    eyebrow: string;
    title: string;
    body: string;
    offer: string;
    points: string[];
    cardTitle: string;
    cardSub: string;
    cardBody: string;
    cta: string;
    or: string;
    whatsapp: string;
    privacy: string;
  };
  finalCta: { eyebrow: string; title: string; body: string; primary: string; secondary: string };
  footer: {
    tagline: string;
    contactTitle: string;
    phone: string;
    whatsapp: string;
    facebook: string;
    campusTitle: string;
    linksTitle: string;
    rights: string;
    /** Developer credit around the ShokherSoft link, so word order fits each language. */
    credit: { before: string; after: string };
  };
  video: { soon: string; close: string };
  /** Prefilled WhatsApp messages. */
  wa: { general: string; book: string };
  form: {
    title: string;
    intro: string;
    back: string;
    sections: { guardian: string; child: string; preference: string };
    fields: {
      guardianName: string;
      phone: string;
      phoneHint: string;
      whatsappSame: string;
      email: string;
      optional: string;
      childName: string;
      childAge: string;
      childClass: string;
      medium: string;
      slot: string;
      levelCheck: string;
      notes: string;
      notesHint: string;
      consent: string;
    };
    mediumOptions: string[];
    slotUnsure: string;
    select: string;
    submit: string;
    submitting: string;
    errors: {
      required: string;
      phone: string;
      email: string;
      age: string;
      consent: string;
      server: string;
      rate: string;
    };
    success: { title: string; body: string; whatsapp: string; home: string };
    trust: string[];
  };
};
