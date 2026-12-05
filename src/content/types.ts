export type Lang = "bn" | "en";

export const LANGS: Lang[] = ["bn", "en"];

/** Bangla is the default: "/" redirects here and it is the hreflang x-default. */
export const DEFAULT_LANG: Lang = "bn";

export type Dict = {
  meta: { title: string; description: string; keywords: string[] };
  nav: {
    links: { id: string; label: string }[];
    register: string;
    levelCheck: string;
    menu: string;
    close: string;
    switchTo: string;
    theme: string;
    call: string;
  };
  offerBar: { text: string; cta: string };
  hero: {
    eyebrow: string;
    titleLines: [string, string, string];
    /** Size of each headline line, relative to the h1 (em), so the lines differ in size but end up about equally wide. */
    titleScale: [number, number, number];
    tagline: string;
    taglineSub: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    note: string;
    videoLabel: string;
    videoSoon: string;
    points: { title: string; text: string }[];
    map: { title: string; address: string; open: string };
  };
  location: { title: string; body: string };
  trust: { title: string; text: string }[];
  problems: {
    title: string;
    items: { title: string; text: string }[];
    answerTitle: string;
    answer: string;
    points: string[];
  };
  method: {
    title: string;
    sub: string;
    whyLabel: string;
    items: { title: string; text: string; why?: string }[];
    cta: string;
  };
  resources: { title: string; body: string; strandsTitle: string; strands: string[]; strandsNote: string; loop: string[] };
  teachers: {
    title: string;
    credentialsTitle: string;
    credentials: string[];
    people: { name: string; role: string; points: string[]; initials: string }[];
    videoLabel: string;
  };
  progress: { title: string; steps: { title: string; text: string }[] };
  course: { title: string };
  levels: {
    heading: string;
    title: string;
    register: string;
    helpTitle: string;
    helpCta: string;
  };
  schedule: {
    title: string;
    body: string;
    note: string;
    cta: string;
  };
  fees: {
    badge: string;
    title: string;
    sub: string;
    tagline: string;
    priceLabel: string;
    scope: string;
    monthly: string;
    perMonth: string;
    upfront: string;
    upfrontNote: string;
    points: string[];
    examNote: string;
    payment: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  pathway: { title: string; body: string; exams: string[] };
  safety: { title: string; items: string[] };
  freebie: { title: string; body: string; cta: string };
  articles: { title: string; items: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; primary: string; secondary: string };
  footer: {
    tagline: string;
    phone: string;
    whatsapp: string;
    facebook: string;
    linksTitle: string;
    links: { id: string; label: string }[];
    hours: string;
    rights: string;
    /** Developer credit around the ShokherSoft link, so word order fits each language. */
    credit: { before: string; after: string };
  };
  video: { soon: string; close: string };
  wa: { levelCheck: string; fees: string; pdf: string; book: string };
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
