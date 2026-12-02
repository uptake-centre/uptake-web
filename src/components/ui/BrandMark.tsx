import Image from "next/image";
import { BRAND } from "@/lib/site";

// Logo icon mark (bars + open book) with the wordmark stacked in two lines:
// "UPTAKE" on top, "LEARNING CENTRE" below. The wordmark is an inline SVG so
// both lines are exactly the same width (textLength). The mark leads: the
// wordmark is drawn at two thirds of the mark's height (h-8 beside h-12) and
// centred on it, so the text reads as secondary to the logo. The outer
// padding and the gap give the lockup room to breathe wherever it sits.
//
// Geometry in viewBox units: Noto Sans capitals are 0.714em tall, so a 37.8
// size gives 27-unit caps and 15.4 gives 11-unit caps, with a 6-unit gap:
// 27 + 6 + 11 = 44, the full viewBox height.
const H = 44;
const W = 145;

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 px-1 py-1 ${className}`}>
      <Image src="/images/uptake-mark.png" alt="" aria-hidden width={263} height={369} priority className="h-12 w-auto" />
      <span className="sr-only">{BRAND}</span>
      <svg
        aria-hidden
        viewBox={`0 0 ${W} ${H}`}
        className="h-8 w-auto overflow-visible pr-1 font-display"
      >
        <text
          x="0"
          y="27"
          textLength={W}
          lengthAdjust="spacing"
          className="fill-current text-accent-strong dark:text-accent"
          style={{ fontSize: 37.8, fontWeight: 800 }}
        >
          UPTAKE
        </text>
        <text
          x="0"
          y={H}
          textLength={W}
          lengthAdjust="spacing"
          className="fill-current text-ink"
          style={{ fontSize: 15.4, fontWeight: 500 }}
        >
          LEARNING CENTRE
        </text>
      </svg>
    </span>
  );
}
