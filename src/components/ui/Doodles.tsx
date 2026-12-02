// Hand-drawn style doodles for solid colour bands (hero, footer): letters,
// stars, a paper plane, a pencil, squiggles and loops in thin strokes.
// Purely decorative. Colour comes from currentColor, so the parent sets it
// (white on the cyan hero). Fewer doodles on phones, and none at the left edge, so nothing sits behind the text.
type D = { x: string; y: string; r: number; s: number; hideSm?: boolean; el: React.ReactNode };

const STAR = <path d="M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 6 20.4l1.3-6.7-5-4.7 6.8-.8z" />;
const LOOP = <path d="M2 16c4-10 8 6 10-2s-6-8-4-2 6 10 12-4" />;
const SQUIGGLE = <path d="M2 12c3-6 5 6 8 0s5 6 8 0 4 4 4 4" />;
const PLANE = <path d="M2 11l20-8-6 18-4-8-10-2zm10 2l10-10" />;
const PENCIL = <path d="M4 20l1-5L16 4l4 4L9 19l-5 1zM14 6l4 4" />;
const BOOK = <path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14" />;
const SPARK = <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />;
const CLOUD = <path d="M7 18h10a4 4 0 0 0 0-8 5 5 0 0 0-9.6-1.4A3.5 3.5 0 0 0 7 18z" />;
const ABC = (
  <text x="1" y="17" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif" stroke="none" fill="currentColor">
    ABC
  </text>
);
const QA = (
  <text x="3" y="18" fontSize="17" fontWeight="800" fontFamily="system-ui, sans-serif" stroke="none" fill="currentColor">
    Aa
  </text>
);

const HERO: D[] = [
  { x: "3%", y: "8%", r: -12, s: 44, el: ABC, hideSm: true },
  { x: "46%", y: "4%", r: 10, s: 30, el: STAR, hideSm: true },
  { x: "88%", y: "6%", r: 0, s: 52, el: CLOUD },
  { x: "2%", y: "58%", r: 8, s: 40, el: PLANE, hideSm: true },
  { x: "40%", y: "88%", r: -6, s: 56, el: LOOP, hideSm: true },
  { x: "93%", y: "48%", r: 14, s: 34, el: PENCIL },
  { x: "56%", y: "46%", r: 0, s: 26, el: SPARK, hideSm: true },
  { x: "20%", y: "92%", r: -8, s: 36, el: BOOK },
  { x: "70%", y: "90%", r: 6, s: 40, el: SQUIGGLE },
  { x: "30%", y: "2%", r: 6, s: 34, el: QA, hideSm: true },
  { x: "82%", y: "80%", r: -10, s: 26, el: STAR },
];

const FOOTER: D[] = [
  { x: "4%", y: "20%", r: -10, s: 40, el: STAR },
  { x: "30%", y: "70%", r: 8, s: 46, el: LOOP, hideSm: true },
  { x: "60%", y: "12%", r: 0, s: 34, el: ABC, hideSm: true },
  { x: "90%", y: "30%", r: 12, s: 38, el: PLANE },
  { x: "75%", y: "75%", r: -6, s: 30, el: SPARK, hideSm: true },
];

export default function Doodles({ set = "hero", className = "" }: { set?: "hero" | "footer"; className?: string }) {
  const items = set === "hero" ? HERO : FOOTER;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}>
      {items.map((d, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width={d.s}
          height={d.s}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`absolute overflow-visible ${d.hideSm ? "hidden md:block" : ""}`}
          style={{ left: d.x, top: d.y, transform: `rotate(${d.r}deg)` }}
        >
          {d.el}
        </svg>
      ))}
    </div>
  );
}

// A wavy edge: transparent above the wave, currentColor below it.
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block h-6 w-full md:h-12 ${className}`}
    >
      <path
        d="M0 30c120-28 240-28 360 0s240 28 360 0 240-28 360 0 240 28 360 0v30H0z"
        fill="currentColor"
      />
    </svg>
  );
}
