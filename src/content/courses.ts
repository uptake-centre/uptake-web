// Course data, English only. Both /bn and /en render this unchanged: course
// names, level details and batch times will come from the portal later, so
// they are not translated. Section titles and marketing copy around them stay
// in the per-language dictionaries (bn.ts, en.ts).

export type CourseFact = { label: string; value: string };
export type Level = { name: string; meta: string };
export type ScheduleSlot = { name: string; times: { day: string; time: string }[] };

export const COURSE = {
  name: "Live Online English (ages 7-16)",
  summary:
    "Each level has 48 core classes (excluding exam preparation and the final exam), 90 minutes each, over 4 months.",
  facts: [
    { label: "Classes per week", value: "3" },
    { label: "Each class", value: "90 minutes" },
    { label: "Students per batch", value: "Max 16" },
    { label: "Length of a level", value: "4 months" },
    { label: "Levels per year", value: "2" },
    { label: "Core classes per level", value: "48 (72 hours)" },
    { label: "Skills", value: "Speaking, Listening, Reading, Writing" },
    { label: "Admission", value: "Through a free Level Check" },
  ] satisfies CourseFact[],
};

export const LEVEL_WORD = "Level";

export const LEVELS: Level[] = [
  "Foundation",
  "Builder",
  "Confidence",
  "Fluency",
  "Advanced",
  "Mastery",
].map((name) => ({ name, meta: "4 months, 48 classes, 72 hours" }));

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    name: "Morning",
    times: [
      { day: "Fri", time: "9:00-10:30 am" },
      { day: "Sat", time: "9:00-10:30 am" },
      { day: "Tue", time: "7:30-9:00 pm" },
    ],
  },
  {
    name: "Afternoon",
    times: [
      { day: "Fri", time: "3:00-4:30 pm" },
      { day: "Sat", time: "3:00-4:30 pm" },
      { day: "Tue", time: "7:30-9:00 pm" },
    ],
  },
  {
    name: "Evening",
    times: [
      { day: "Fri", time: "7:30-9:00 pm" },
      { day: "Sat", time: "7:30-9:00 pm" },
      { day: "Tue", time: "7:30-9:00 pm" },
    ],
  },
];
