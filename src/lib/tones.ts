// Fruit Basket accents (see globals.css). Lists cycle through these so
// neighbouring items get different colours; cyan stays the brand colour.
export const TONES = ["tone-mango", "tone-lime", "tone-strawberry", "tone-blueberry"] as const;

export const tone = (i: number) => TONES[i % TONES.length];

// One fixed colour per course, matching its picture:
// Foundation (first letters) mango, Starters (sprout) lime,
// Movers (bike) strawberry, Flyers (paper plane, sky) blueberry.
export const COURSE_TONES = TONES;
