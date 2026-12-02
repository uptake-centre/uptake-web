import Image from "next/image";
import { BRAND } from "@/lib/site";

// Logo icon mark (bars + open book) with the wordmark stacked in two lines:
// "UPTAKE" on top, "LEARNING CENTRE" below. The wordmark is an inline SVG so
// both lines are exactly the same width (textLength) and the block is exactly
// the logo's height: the top of UPTAKE's capitals lines up with the top of the
// mark and the baseline of LEARNING CENTRE with its bottom. It scales with the
// mark, so changing the h-* class on both keeps the lockup aligned. The outer
// padding and the gap give the lockup room to breathe wherever it sits.
//
// Geometry in viewBox units (1 unit = 1px at h-11): Noto Sans capitals are
// 0.714em tall, so a 37.8 size gives 27-unit caps and 15.4 gives 11-unit caps,
// with a 6-unit gap: 27 + 6 + 11 = 44.
const H = 44;
const W = 145;

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3.5 px-1 py-1.5 ${className}`}>
      <Image src="/images/uptake-mark.png" alt="" aria-hidden width={263} height={369} priority className="h-11 w-auto" />
      <span className="sr-only">{BRAND}</span>
      <svg
        aria-hidden
        viewBox={`0 0 ${W} ${H}`}
        className="h-11 w-auto overflow-visible pr-1 font-display"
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
