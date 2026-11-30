// Course data, English only. Both /bn and /en render this unchanged: course
// names, level details and batch options will come from the portal later, so
// they are not translated. Section titles and marketing copy around them stay
// in the per-language dictionaries (bn.ts, en.ts).
// Source: the client's corrected reference site (uptake-lc.netlify.app, Nov 2026).

export type CourseFact = { label: string; value: string };
export type Course = {
  name: string;
  tagline: string;
  age: string;
  duration: string;
  levels: number;
  syllabus: string[];
  skills: string[];
  /** Cambridge English exam the course prepares for, if any. */
  exam?: string;
  outcome: string;
};

export const COURSES_INTRO = {
  eyebrow: "Our courses",
  title: "Our Courses",
  body: "Every course is built on five strands: Listening, Speaking, Reading, Writing and Use of English (grammar, vocabulary and sentence structure). Every child is placed considering both age and language level, after a short diagnostic test.",
  facts: { age: "Age", duration: "Duration", levels: "Levels", skills: "Skills developed", outcome: "By the end of the course" },
  placementTitle: "Placed by level, not age.",
  placement:
    "The ages above are a guide only. Before joining, every child takes a short level test, and is placed in a batch at their own level based on the result.",
};

export const COURSES: Course[] = [
  {
    name: "Foundation",
    tagline: "Letters, sounds and first words",
    age: "6–7 years",
    duration: "5 months",
    levels: 1,
    syllabus: ["Basic Grammar", "Phonics 1", "Repetitive-word Stories", "Topic-based English", "Values"],
    skills: ["Early Reading", "Listening", "Vocabulary", "Speaking"],
    outcome: "Can introduce themselves, recognise English sounds and read short words.",
  },
  {
    name: "Starters",
    tagline: "Everyday speech and sentence building",
    age: "7–8 years",
    duration: "10 months",
    levels: 2,
    syllabus: ["Everyday Grammar", "Phonics 2", "Simple-sentence Stories", "Topic-based English", "Values"],
    skills: ["Reading", "Listening", "Vocabulary", "Simple Writing", "Conversation"],
    exam: "Cambridge English Starters exam preparation",
    outcome: "Can hold everyday conversations and ask and answer questions on their own.",
  },
  {
    name: "Movers",
    tagline: "Describing and talking about the past",
    age: "8–10 years",
    duration: "10 months",
    levels: 2,
    syllabus: ["Descriptive Grammar", "Phonics 3", "Sequential Stories", "Topic-based English", "Values"],
    skills: ["Deeper Reading", "Paragraph Writing", "Listening", "Vocabulary", "Fluent Speaking"],
    exam: "Cambridge English Movers exam preparation",
    outcome: "Can describe people, places and past events in a few sentences.",
  },
  {
    name: "Flyers",
    tagline: "Stories, opinions and presentations",
    age: "9–12 years",
    duration: "10 months",
    levels: 2,
    syllabus: ["Story & Opinion Grammar", "Pronunciation", "Character & Deeper Reading", "Topic-based English", "Values"],
    skills: ["Creative Writing", "Presentation", "Vocabulary", "Listening", "Fluent Speaking", "Deeper Reading"],
    exam: "Cambridge English Flyers exam preparation",
    outcome: "Can tell stories, give their own opinion and make short presentations in front of the class.",
  },
];

/** CEFR ladder for the pathway section. `offered` marks the steps taught now. */
export const PATHWAY_STEPS = [
  { cefr: "Foundation", level: "", offered: true },
  { cefr: "Pre-A1", level: "Level 1", offered: true },
  { cefr: "A1", level: "Level 2", offered: true },
  { cefr: "A2", level: "Level 3", offered: true },
  { cefr: "B1", level: "Level 4", offered: false },
  { cefr: "B2", level: "Level 5", offered: false },
  { cefr: "C1", level: "Level 6", offered: false },
];

/** Options for the registration form's class-mode field. */
export const CLASS_MODES = ["Campus (Aftabnagar)", "Online"];

/** Used in structured data. */
export const COURSE = {
  name: "English for Young Learners (ages 6-12)",
  summary:
    "Cambridge English courses for ages 6 to 12: Foundation, Starters, Movers and Flyers. 3 classes a week, 1.5 hours each, at most 16 students per batch. On campus in Aftabnagar, Dhaka, or live online.",
};
