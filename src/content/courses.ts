// Course data, English only. Both /bn and /en render this unchanged: course
// names, level details and batch times will come from the portal later, so
// they are not translated. Section titles and marketing copy around them stay
// in the per-language dictionaries (bn.ts, en.ts).
// Source: the client's corrected reference site (uptake-lc.netlify.app, Nov 2026).

export type CourseFact = { label: string; value: string };
export type Level = { name: string; meta: string };
export type ScheduleSlot = { name: string; times: { day: string; time: string }[] };

export const COURSE = {
  name: "English for Young Learners (ages 6-12)",
  summary:
    "Every course is built on five strands: Listening, Speaking, Reading, Writing and Use of English (grammar, vocabulary and sentence structure). The ages are a guide only: every child takes a short level test and is placed in a batch at their own level.",
  facts: [
    { label: "Classes per week", value: "3" },
    { label: "Each class", value: "1.5 hours" },
    { label: "Students per batch", value: "Max 16" },
    { label: "Ages", value: "6-12" },
    { label: "Courses", value: "4 (Foundation to Flyers)" },
    { label: "Where", value: "Aftabnagar campus or online" },
    { label: "Certificate", value: "Cambridge English" },
    { label: "Admission", value: "Through a short level test" },
  ] satisfies CourseFact[],
};

export const LEVEL_WORD = "Course";

export const LEVELS: Level[] = [
  { name: "Foundation", meta: "Ages 6–7 · 5 months · 1 level · Letters, sounds and first words" },
  { name: "Starters", meta: "Ages 7–8 · 10 months · 2 levels · Cambridge English Starters" },
  { name: "Movers", meta: "Ages 8–10 · 10 months · 2 levels · Cambridge English Movers" },
  { name: "Flyers", meta: "Ages 9–12 · 10 months · 2 levels · Cambridge English Flyers" },
];

// Days, not batch times: the third day and the time are set per batch.
export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    name: "Day 1",
    times: [
      { day: "Day", time: "Friday" },
      { day: "Class", time: "1.5 hours" },
    ],
  },
  {
    name: "Day 2",
    times: [
      { day: "Day", time: "Saturday" },
      { day: "Class", time: "1.5 hours" },
    ],
  },
  {
    name: "Day 3",
    times: [
      { day: "Day", time: "Mon / Tue / Wed / Thu" },
      { day: "Class", time: "1.5 hours" },
    ],
  },
];

/** Options for the registration form's class-type field. */
export const CLASS_MODES = ["Campus (Aftabnagar)", "Online"];

/** Campus location (the client's Google Maps pin). */
export const CAMPUS = {
  address: "House 13, Main Road, Block G, Aftabnagar, Dhaka",
  mapUrl: "https://maps.app.goo.gl/1aMbSRjiGPHox2FTA",
  embedUrl: "https://maps.google.com/maps?q=23.7647674,90.4469469&z=16&output=embed",
};
