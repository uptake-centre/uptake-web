// Playful Fruit Basket shapes scattered around the hero copy: a mango sun,
// a strawberry star, a lime squiggle and blueberry dots. Purely decorative.
export default function FruitShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
      <svg viewBox="0 0 40 40" className="absolute -top-3 right-2 size-12 text-mango sm:right-8 sm:size-16 lg:right-0">
        <circle cx="20" cy="20" r="9" fill="currentColor" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={20 + Math.cos(a) * 13}
              y1={20 + Math.sin(a) * 13}
              x2={20 + Math.cos(a) * 18}
              y2={20 + Math.sin(a) * 18}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <svg viewBox="0 0 40 40" className="absolute top-[38%] -right-1 size-10 rotate-12 text-strawberry sm:size-12 lg:-right-6">
        <path
          d="M20 3l4.9 10.3 11.1 1.5-8.1 7.8 2 11.2L20 28.4 10.1 33.8l2-11.2-8.1-7.8 11.1-1.5z"
          fill="currentColor"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 80 24" className="absolute -bottom-6 left-[38%] hidden h-7 w-28 text-lime sm:block">
        <path
          d="M3 14c8-12 14 8 22-2s14 8 22-2 14 8 22-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
      <svg viewBox="0 0 40 20" className="absolute -bottom-7 right-[12%] hidden h-6 w-12 text-blueberry sm:block">
        <circle cx="6" cy="10" r="5" fill="currentColor" />
        <circle cx="20" cy="6" r="4" fill="currentColor" opacity=".7" />
        <circle cx="32" cy="12" r="5" fill="currentColor" opacity=".45" />
      </svg>
    </div>
  );
}
